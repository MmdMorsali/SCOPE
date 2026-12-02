# SCOPE project page

This GitHub Pages site accompanies *SCOPE: Support-Conditioned Planning for Efficient Image Editing*. The captioned method film, comparison figures, fonts, and benchmark data are bundled locally.

## Preview

Open `index.html` in a browser, or run this command from the extracted directory to preview the film and captions over HTTP.

```sh
python3 -m http.server 8000
```

Visit [http://localhost:8000/](http://localhost:8000/).

## Set the release links

Edit `site-config.js` when each resource becomes public:

| Field | Link |
| --- | --- |
| `paperUrl` | The public arXiv abstract URL |
| `modelUrl` | The model card or public model repository |
| `checkpointUrl` | The checkpoint file or release page |

Each blank field displays a pending status. Setting `paperUrl` also adds that URL to the BibTeX shown on the page. When a single release hosts the model and weights, both fields can point to that release.

## Update GitHub Pages

Commit the extracted files to the configured GitHub Pages source. For a branch deployed from the repository root, place `index.html`, `site-config.js`, `assets/`, `README.md`, and `.nojekyll` at the root. Use the same layout inside `docs/` if that is the configured publishing folder.

The canonical URL and social preview metadata in `index.html` use the project address listed in the manuscript, `https://mmdmorsali.github.io/SCOPE/`. Update those metadata URLs if the project moves.

See [GitHub’s guide to configuring a Pages publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Media and measurements

- The method film includes an English caption track. Its intermediate denoising frames are schematic, and its final image is the saved Qwen-Image-Edit result from SCOPE + VTP.
- The qualitative figures use matched saved outputs. `assets/provenance.json` records the source cases, figures, and manuscript table labels.
- Open Sans is bundled under the license in `assets/fonts/`.
