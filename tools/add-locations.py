"""Run with Python, click places on the map, then save to travel/locations.js."""
import json
import webbrowser
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from tempfile import NamedTemporaryFile
from threading import Lock

file = Path(__file__).resolve().parents[1] / "travel" / "locations.js"
save_lock = Lock()
page = """<!doctype html>
<meta charset="utf-8">
<link rel="icon" href="data:,">
<title>Add locations</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css">
<style>
  body { margin:0; display:grid; grid-template-rows:auto 1fr; height:100dvh;
         background:#17191d; color:#ddd; font:15px system-ui; color-scheme:dark }
  header { display:flex; flex-wrap:wrap; align-items:center; gap:12px; padding:10px 16px }
  input, button { font:inherit; padding:5px 10px }
  #map { cursor:crosshair }
</style>
<header>
  <span id="hint">Click the map to add a place</span>
  <input id="city" placeholder="Name (optional)" disabled>
  <button id="undo" disabled>Undo</button>
  <button id="save" disabled>Save</button>
</header>
<div id="map"></div>
<script src="https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js"></script>
<script src="locations.js"></script>
<script>
const map = L.map("map", { doubleClickZoom:false, worldCopyJump:true }).setView([35, 10], 3);
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);
const dot = (point, color) => L.circleMarker(point, {
  radius:5, color, fillOpacity:1, bubblingMouseEvents:false
}).addTo(map);
for (const [, lat, lon] of locations) dot([lat, lon], "#315985");

const pending = [];
function update() {
  city.disabled = undo.disabled = save.disabled = !pending.length;
  city.value = pending.at(-1)?.name || "";
  save.textContent = pending.length ? "Save (" + pending.length + ")" : "Save";
}
map.on("click", e => {
  const point = e.latlng.wrap();
  if (pending.some(p => p.getLatLng().equals(point))) return;
  hint.textContent = "Click the map to add a place";
  pending.push(dot(point, "#d65c23"));
  update();
  city.focus();
});
city.oninput = () => pending.at(-1).name = city.value;
undo.onclick = () => { pending.pop().remove(); update(); };
save.onclick = async () => {
  const rows = pending.map(p => [p.name?.trim() || "", p.getLatLng().lat, p.getLatLng().lng]);
  document.body.inert = true;
  try {
    const response = await fetch("/", { method: "POST", body: JSON.stringify(rows) });
    if (!response.ok) throw Error();
    for (const p of pending.splice(0)) p.setStyle({color:"#315985"});
    hint.textContent = "Saved to locations.js";
  } catch {
    alert("Your points are still queued. Keep this tab open and check the Python window.");
  }
  document.body.inert = false;
  update();
};
</script>"""


def save_locations(rows):
    text = file.read_text(encoding="utf-8").rstrip()
    if not text.endswith("];"):
        raise ValueError("Check the end of locations.js before saving.")
    start = text[:-2].rstrip()
    if start.endswith("]"):
        start += ","
    lines = "\n".join(f"  [{json.dumps(name, ensure_ascii=False)}, {lat:.3f}, {lon:.3f}],"
                      for name, lat, lon in rows)
    if start.endswith(lines):  # A retry after a lost response.
        return

    data = (start + "\n" + lines + "\n];\n").encode()
    with NamedTemporaryFile(dir=file.parent, prefix=".locations-", suffix=".bak", delete=False) as out:
        backup = Path(out.name)
        out.write(data)
    try:
        backup.replace(file)
    except PermissionError:
        # Windows may allow writing the existing file but block replacing it.
        file.write_bytes(data)
        if file.read_bytes() != data:
            raise OSError("Could not verify locations.js")
        try:
            backup.unlink()
        except OSError:
            print("Saved. Extra recovery copy:", backup)


class Editor(BaseHTTPRequestHandler):
    def do_GET(self):
        if self.path == "/locations.js":
            content, mime = file.read_bytes(), "text/javascript"
        elif self.path == "/":
            content, mime = page.encode(), "text/html"
        else:
            return self.send_error(404)
        self.send_response(200)
        self.send_header("Content-Type", mime + "; charset=utf-8")
        self.end_headers()
        self.wfile.write(content)

    def do_POST(self):
        if self.path != "/" or self.headers.get("Origin") != url:
            return self.send_error(403)
        try:
            rows = json.loads(self.rfile.read(int(self.headers["Content-Length"])))
            with save_lock:
                save_locations(rows)
        except (OSError, ValueError) as error:
            self.log_error("Save failed: %s. Check travel/.locations-*.bak for recovery.", error)
            return self.send_error(500)
        self.send_response(204)
        self.end_headers()


if __name__ == "__main__":
    with ThreadingHTTPServer(("127.0.0.1", 0), Editor) as server:
        url = f"http://127.0.0.1:{server.server_port}"
        print(url, "Press Ctrl+C to stop.")
        webbrowser.open(url)
        server.serve_forever()
