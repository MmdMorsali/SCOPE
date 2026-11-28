# SCOPE project page

**SCOPE: Support-Conditioned Planning for Efficient Image Editing**

This folder is ready for GitHub Pages. It contains a static research site,
matched benchmark outputs, ROI overlays, a 41-second method film
with English captions, an interactive denoising schedule, and the manuscript's benchmark summary. All assets
are local; the page needs no build step or inference server.

## 1. Review it locally

Unzip the archive. Open `index.html` in a browser, or run this from the
extracted folder:

```shell
python3 -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000). Serving the folder is
recommended when checking the film's caption track.

## 2. Publish on GitHub Pages

1. Create a GitHub repository named `scope` (or choose your permanent name).
   On GitHub Free, use a public repository for Pages.
2. Commit the **contents** of this folder to the repository's `main` branch:
   `index.html`, `site-config.js`, `assets/`, `README.md`, and `.nojekyll`.
   Keep `index.html` at the repository root. Include the leading-dot file
   `.nojekyll`; it marks this as a ready-to-serve static site.
3. Open **Settings → Pages**. For **Source**, select **Deploy from a branch**.
   Set **Branch** to `main` and the folder to `/ (root)`, then save.
4. When deployment completes, use the URL shown in **Settings → Pages**.
   For a repo called `scope`, it normally takes the form
   `https://YOUR-GITHUB-NAME.github.io/scope/`.

[GitHub's publishing-source instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

If you already uploaded an earlier version, replace the site files in the
same branch, keeping the directory layout. Keep your existing `site-config.js`
if you have already filled in any release links.

## 3. Add the paper, code, and live demo later

Edit only `site-config.js` to activate the corresponding links:

```js
window.SCOPE_SITE = {
  authors: [], // add the final author names in manuscript order
  paperUrl: "", // arXiv abstract URL, once public
  codeUrl: "", // public implementation repository
  demoUrl: "", // hosted inference demo, if available
};
```

Empty paper and code URLs show **Coming soon**. An empty live-demo URL hides
that row. The saved-output demo already works. Keep committing to the same
branch and keep the account and repository names unchanged to retain the
same project page URL.

For a richer link preview, add these tags in the HTML `<head>` once you know
the permanent URL. Replace both example URLs:

```html
<link rel="canonical" href="https://YOUR-GITHUB-NAME.github.io/scope/">
<meta property="og:url" content="https://YOUR-GITHUB-NAME.github.io/scope/">
<meta property="og:image" content="https://YOUR-GITHUB-NAME.github.io/scope/assets/scope-social.jpg">
<meta property="og:image:alt" content="SCOPE method film and the umbrella character edit">
```

## Media and benchmarks

- The interactive gallery uses full-frame WebP copies of saved input and
  output images. The dancing-dog hero can compare against the source or the
  same-seed dense result. The hero and film crop slightly to align aspect
  ratios for the wipe.
- The **Method** section includes the original cat overview from the main
  paper. The PDF is in `assets/figures/roi_method_final.pdf`.
- Red boxes come from the saved planner records. The hero toggle shows the
  saved ROI in the geometry of the original input.
- The film and the Qwen gallery feature the saved umbrella result from
  SCOPE + VTP. Plain SCOPE is still selectable in the gallery. The visible
  noise and traces illustrate stepwise ROI updates, linear background
  transport, and full-context refreshes at steps 6 and 18. Matched crops
  show schematic detail at steps 26 and 27 alongside the saved result
  at step 28. The intermediate states were not recorded during inference.
- `assets/provenance.json` records which cases and benchmark tables were used.
  Headline numbers use VTP on Step1X and Qwen. The results chart also provides
  the full-conditioning runs; FLUX always uses full conditioning.
- Open Sans is bundled under the license in `assets/fonts/`.
