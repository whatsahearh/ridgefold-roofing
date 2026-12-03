# Ridgefold Roofing Co.

An English-language residential roofing portfolio concept by Denys Hurov.
The responsive site runs in the browser with local assets and no build step.

## Run locally

Open index.html or run the following in this folder and visit http://localhost:8000.

    python3 -m http.server 8000

## Customize

- Edit index.html for content, phone links, service towns and map pins.
- Edit style.css for typography, color, motion and responsive layouts.
- Edit app.js for estimator rates, complexity factors, removal cost and export.
- Replace the paired WebP images in assets with matching views from the same camera position.

The estimator uses roof surface area in square feet. It multiplies area by the material rate and complexity factor, adds optional removal per square foot, and rounds each end to the nearest $50. Save estimate stores the current settings in the visitor's browser. Download creates a plain-text summary.

## Deploy

Upload index.html, style.css, app.js and assets together to your static server's web root. For GitHub Pages, place the same files in your repository root and select that branch and root directory as the publishing source.

The company, project imagery, rates and phone number are demonstration content. The map shows schematic town coverage.

## Budget and reuse

The optional budget field accepts whole US dollars, including 20000 or 20,000. The surface-area slider controls the estimate independently. The budget comparison is saved and exported with your selections.

On your Mac, extract the ZIP, open the project folder in VS Code, and open index.html in Safari for a quick preview. For the next client, duplicate the whole folder and give the copy its own name. Update company details and every tel: link in index.html, change project images in assets, then update material rates and the storageKey in app.js. Review the map labels and pin positions for the new service area.

To keep the code on GitHub, create a new repository and upload the extracted files and assets directory together. Keep index.html at the root and commit the upload. In Settings → Pages, choose Deploy from a branch, main, and / (root) to host the public demo.
