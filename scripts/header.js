const root = new URL("../", document.currentScript.src);
const nav = document.createElement("nav");

nav.innerHTML = `
  <a class="portrait" href="${root}"><img src="${root}images/profile.webp" width="44" height="44" alt="Laurence Wilkes"></a>
  <a href="${root}about/">About</a>
  <a href="${root}projects/">
    <span class="wide-only">Posts and projects</span>
    <span class="compact-only">Projects</span>
  </a>
  <a href="${root}research/">Research</a>
  <a href="${root}travel/">Travel</a>
`;

const page = new URL("./", location.href).pathname;

for (const link of nav.querySelectorAll("a")) {
  if (link.pathname === page) link.setAttribute("aria-current", "page");
  else if (link.pathname !== root.pathname && page.startsWith(link.pathname)) link.setAttribute("aria-current", "true");
}

document.currentScript.replaceWith(nav);

if (location.protocol === "file:") {
  // Opening a folder directly on disk shows its contents instead of its homepage.
  addEventListener("DOMContentLoaded", () => {
    for (const link of document.querySelectorAll("nav a, .gallery a")) link.href += "index.html";
  });
}
