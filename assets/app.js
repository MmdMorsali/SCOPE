"use strict";

const config = window.SCOPE_SITE ?? {};
const citation = document.querySelector("#bibtex");

function publicUrl(value) {
  if (typeof value !== "string" || !value.trim()) return null;

  try {
    const url = new URL(value.trim());
    return ["https:", "http:"].includes(url.protocol) ? url : null;
  } catch {
    return null;
  }
}

for (const row of document.querySelectorAll("[data-resource]")) {
  const resource = row.dataset.resource;
  const url = publicUrl(config[resource + "Url"]);
  if (!url) continue;

  const link = row.querySelector(".resource-link");
  link.href = url.href;
  link.hidden = false;
  row.querySelector(".resource-status").hidden = true;

  if (resource === "paper") {
    citation.textContent = citation.textContent.replace(/\n}$/, ",\n  url    = {" + url.href + "}\n}");
  }
}

const copyButton = document.querySelector("[data-copy-citation]");
const copyStatus = document.querySelector("[data-copy-status]");
let resetCopyLabel;

copyButton.hidden = false;
copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(citation.textContent);
    copyButton.textContent = "Copied";
    copyStatus.textContent = "BibTeX copied to clipboard.";
  } catch {
    const range = document.createRange();
    range.selectNodeContents(citation);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    copyButton.textContent = "Selected";
    copyStatus.textContent = "BibTeX selected. Use your browser’s copy shortcut.";
  }

  clearTimeout(resetCopyLabel);
  resetCopyLabel = setTimeout(() => {
    copyButton.textContent = "Copy BibTeX";
    copyStatus.textContent = "";
  }, 2500);
});
