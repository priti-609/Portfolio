# Priti Sangle – Developer Portfolio

A static portfolio website built with plain HTML, CSS and JavaScript (no frameworks, no build step).

## Files

| File | What it does |
|------|--------------|
| `index.html` | All the page content (sections, text, links) |
| `css/style.css` | Colors, fonts, layout, animations, mobile styles |
| `js/script.js` | Mobile menu, scroll progress bar, active menu link, scroll animations |
| `assets/Priti_Sangale_Resume.pdf` | The resume people can download |
| `assets/images/priti-sangle.jpg` | Your photo (the original, unedited) |
| `assets/favicon.svg` | Browser tab icon |

## Run locally

1. Open the `portfolio` folder in VS Code.
2. Install the **Live Server** extension, right-click `index.html`, choose **Open with Live Server**.
   (Or just double-click `index.html` to open it in your browser.)

## Publish with GitHub Pages

1. Create a new public repository on GitHub, e.g. `portfolio`.
2. Upload everything inside this folder (so `index.html` is at the top level of the repo).
3. Go to **Settings → Pages**, set **Source** to *Deploy from a branch*, branch **main**, folder **/ (root)**, then Save.
4. After a minute your site is live at `https://priti-609.github.io/portfolio/`.
   (Name the repo `priti-609.github.io` to get the shorter address `https://priti-609.github.io/`.)

## Easy edits
- **Replace your photo:** overwrite `assets/images/priti-sangle.jpg` (keep the same name).
- **Use real project screenshots:** in `index.html`, replace the `<div class="mock-window">...</div>` inside each `.thumb` with
  `<img src="assets/images/resume-builder.png" alt="Resume Builder screenshot">` and add the image to `assets/images/`.
- **Add a Live Demo button:** only if a project is really hosted online, add
  `<a class="btn btn-secondary" href="YOUR-LIVE-LINK" target="_blank" rel="noopener noreferrer">Live Demo</a>` next to the GitHub button.
