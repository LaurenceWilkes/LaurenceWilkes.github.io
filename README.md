# Portfolio

Run `python -m http.server 8000` from this folder and open [localhost:8000](http://localhost:8000). The site needs no build step.

## Editing the site

- `index.html` and `about/index.html` contain the homepage and biography.
- `scripts/header.js` defines the navigation for every page.
- `travel/locations.js` lists the cities on the map. Add one row per city with its name, latitude and longitude.
- Travel loads Leaflet and Leaflet.heat from jsDelivr. MapLibre renders the OpenFreeMap Dark tiles. The map needs an internet connection.
- `styles.css` contains shared styles first, then page layouts and project-specific rules.
- `scripts/background.js` draws the symbol trail on Home, About, Research, Travel and the project listing.
- On pages with the symbol canvas, `styles.css` automatically shades paragraphs, headings and dates inside `<main>`.

Each page lives in its own folder. For example, `projects/stable-fluids/index.html` is served at `/projects/stable-fluids/`.

To add a project, copy the `projects/project-template/` folder to `projects/my-project/` and edit its `index.html`. Add a row in `projects/index.html`, newest first, linking to `my-project/`. Put the HTML preview in `images/previews/`. The template loads MathJax for equations. Remove that script if the article has none.

## Optional tools

Run these from the site root when the corresponding content changes.

| Command | Purpose |
| --- | --- |
| `python tools/add-locations.py` | Opens a local map. Click to add places, optionally type a name after each click, then press Save to append them to `travel/locations.js`. Press Ctrl+C in the terminal to stop. |
| `python tools/generate-wordcloud.py` | Rebuilds `scripts/words.js` from the project list and articles. Requires Beautiful Soup 4. |
| `python tools/bell-surface.py` | Regenerates the surface plot in `images/ripple-simulation/`. |
| `python tools/hodge.py` | Regenerates the three vector fields in `images/stable-fluids/`. |
| `.\tools\convert-webp.ps1 -Directory images -Quality 80` | Converts JPG files in the chosen folder to WebP using `cwebp`. Replaces matching WebP files. |

Both diagram scripts require NumPy and Matplotlib.

## Notes from before the redesign

### Essential
- Finish off projects which are already listed
    * Ripple simulation (barely started)
    * Finish off the K-means ASCII article.

### To be done
- Include dates and times 
- Website can be improved by html being generated somehow: Use something like flask? At least research this
- Improve the Bio/tagline etc
- Include a whole lot more other projects and things I have worked on

### Could do...
- Set up the website to work with the wilkes.be domain

### Done
- Set up as a GitHub project
- Come up with a better way of producing the preview ascii images
