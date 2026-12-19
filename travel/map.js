const points = locations.map(([, lat, lon]) => [lat, lon]);
const map = L.map("map", {
  maxZoom: 6,
  bounceAtZoomLimits: false,
  zoomSnap: 0.1,
  maxBounds: [[-85, -180], [85, 180]],
  maxBoundsViscosity: 1,
});

function fitCities() {
  const width = map.getSize().x;
  map.setMinZoom(0);
  map.fitBounds(points, { padding: [width * 0.1, 28], animate: false });
  map.setMinZoom(Math.log2(width / 256)); // Keep a single world across the map.
}

fitCities();
map.attributionControl.setPrefix(false);

L.maplibreGL({ style: "https://tiles.openfreemap.org/styles/dark" }).addTo(map);
map.on("resize", fitCities);

L.heatLayer(points, {
  radius: 12,
  blur: 14,
  minOpacity: 0.6,
  maxZoom: 3,
  gradient: { 0.1: "#3b5b82", 0.32: "#61abc6", 0.55: "#9ad3cd", 0.85: "#e5b288" },
}).addTo(map);
