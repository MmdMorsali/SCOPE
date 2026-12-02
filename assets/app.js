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

function setupComparison() {
  const frame = document.querySelector("#hero-compare");
  const range = frame.querySelector(".compare-range");
  const label = frame.querySelector(".compare-label-left");
  const hint = document.querySelector("#hero-compare-hint");
  const tools = document.querySelector(".compare-tools");
  const modes = tools.querySelectorAll("[data-compare-view]");
  let pointer = null;

  function updateSplit() {
    const split = Number(range.value);
    const left = frame.dataset.view === "dense" ? "dense baseline" : "input";
    frame.style.setProperty("--split", split + "%");
    range.setAttribute("aria-valuetext", split + "% " + left + ", " + (100 - split) + "% SCOPE output");
  }

  function showView(view) {
    frame.dataset.view = view;
    label.textContent = { input: "Input", dense: "Dense baseline", region: "Predicted edit region" }[view];
    range.hidden = hint.hidden = view === "region";

    for (const button of modes) {
      button.setAttribute("aria-pressed", String(button.dataset.compareView === view));
    }

    updateSplit();
  }

  function moveDivider(event) {
    const { left, width } = frame.getBoundingClientRect();
    range.value = String(Math.round(100 * (event.clientX - left) / width));
    updateSplit();
  }

  function clearDrag(event) {
    if (pointer?.id !== event.pointerId) return;
    pointer = null;
    frame.classList.remove("is-dragging");
  }

  range.addEventListener("pointerdown", (event) => {
    if (pointer || !event.isPrimary || event.button !== 0) return;

    event.preventDefault();
    range.setPointerCapture(event.pointerId);
    pointer = { id: event.pointerId, x: event.clientX, y: event.clientY, dragging: event.pointerType === "mouse" };

    if (pointer.dragging) {
      range.focus({ preventScroll: true });
      frame.classList.add("is-dragging");
      moveDivider(event);
    }
  });

  range.addEventListener("pointermove", (event) => {
    if (pointer?.id !== event.pointerId) return;

    if (!pointer.dragging) {
      const horizontal = Math.abs(event.clientX - pointer.x);
      const vertical = Math.abs(event.clientY - pointer.y);
      if (horizontal < 8 || horizontal <= vertical) return;

      pointer.dragging = true;
      frame.classList.add("is-dragging");
    }

    moveDivider(event);
  });

  range.addEventListener("pointerup", (event) => {
    if (pointer?.id !== event.pointerId) return;

    if (pointer.dragging || Math.hypot(event.clientX - pointer.x, event.clientY - pointer.y) < 8) {
      moveDivider(event);
    }
    clearDrag(event);
  });

  range.addEventListener("pointercancel", clearDrag);
  range.addEventListener("lostpointercapture", clearDrag);
  range.addEventListener("input", updateSplit);
  for (const button of modes) {
    button.addEventListener("click", () => showView(button.dataset.compareView));
  }

  tools.hidden = false;
  showView("input");
}

function setupSchedule() {
  const panel = document.querySelector("#denoising-schedule");
  const inspector = document.querySelector("#schedule-inspector");
  const range = document.querySelector("#schedule-range");
  const position = document.querySelector("#schedule-position");
  const play = document.querySelector("#schedule-play");
  const playLabel = play.querySelector("span:last-child");
  const scopeLabel = document.querySelector("#scope-phase span");
  const regioneLabel = document.querySelector("#regione-phase span");
  const inside = document.querySelector("#inside-state");
  const outside = document.querySelector("#outside-state");
  const tracks = Array.from(panel.querySelectorAll(".schedule-steps"));
  const cells = tracks.map((track) => Array.from(track.children));
  const lastStep = Number(range.max);
  let activeStep = Number(range.value);
  let timer = null;

  const phases = {
    start: { label: "Dense start", inside: "Update with full context", outside: "Update with full context", delay: 630 },
    regional: { label: "Regional step", inside: "Denoise the edit region", outside: "Advance with cached velocity", delay: 310 },
    refresh: { label: "Full-context refresh", inside: "Refresh with full context", outside: "Re-estimate cached velocity", delay: 1100 },
    finish: { label: "Dense smoothing", inside: "Smooth with full context", outside: "Smooth with full context", delay: 630 },
  };

  function phaseAt(cell, step) {
    if (cell.classList.contains("refresh")) return "refresh";
    if (!cell.classList.contains("dense")) return "regional";
    return step >= lastStep - 1 ? "finish" : "start";
  }

  function renderStep(step) {
    for (const row of cells) {
      row[activeStep - 1].classList.remove("is-current");
      row[step - 1].classList.add("is-current");
    }
    activeStep = step;

    const mode = phaseAt(cells[0][step - 1], step);
    const scope = phases[mode];
    const regioneMode = phaseAt(cells[1][step - 1], step);
    const regione = phases[regioneMode];
    panel.dataset.mode = mode;
    panel.style.setProperty("--active-step", String(step));
    tracks[0].dataset.phase = mode;
    tracks[1].dataset.phase = regioneMode;
    range.value = String(step);
    position.textContent = String(step).padStart(2, "0") + " / " + lastStep;
    range.setAttribute("aria-valuetext", "Step " + step + " of " + lastStep + ", SCOPE " + scope.label.toLowerCase() + ", native RegionE " + regione.label.toLowerCase());
    scopeLabel.textContent = scope.label;
    regioneLabel.textContent = regione.label;
    inside.textContent = scope.inside;
    outside.textContent = scope.outside;
  }

  function pause() {
    window.clearTimeout(timer);
    timer = null;
    panel.classList.remove("is-playing");
    playLabel.textContent = activeStep === lastStep ? "Replay schedule" : "Play schedule";
  }

  function advance() {
    if (activeStep === lastStep) {
      pause();
      return;
    }

    timer = window.setTimeout(() => {
      renderStep(activeStep + 1);
      advance();
    }, phases[panel.dataset.mode].delay);
  }

  range.addEventListener("input", () => {
    renderStep(Number(range.value));
    pause();
  });

  tracks.forEach((track, rowIndex) => {
    track.addEventListener("click", (event) => {
      const cellIndex = cells[rowIndex].indexOf(event.target);
      if (cellIndex < 0) return;

      renderStep(cellIndex + 1);
      pause();
    });
  });

  play.addEventListener("click", () => {
    if (timer !== null) {
      pause();
      return;
    }

    if (activeStep === lastStep) renderStep(1);
    panel.classList.add("is-playing");
    playLabel.textContent = "Pause schedule";
    advance();
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden && timer !== null) pause();
  });
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting && timer !== null) pause();
    });
    observer.observe(panel);
  }

  renderStep(activeStep);
  panel.classList.add("is-interactive");
  inspector.hidden = play.hidden = false;
}

function setupBenchmarkSwitch() {
  const controls = document.querySelector(".chart-switch");
  const status = document.querySelector("#chart-status");
  const groups = Array.from(document.querySelectorAll("[data-full-latency]"), (group) => ({
    full: group.dataset.fullLatency,
    vtp: group.dataset.vtpLatency,
    editor: group.querySelector("h4").firstChild.textContent.trim(),
    variant: group.querySelector("[data-chart-variant]"),
    method: group.querySelector("[data-chart-method]"),
    latency: group.querySelector("[data-chart-latency]"),
    bar: group.querySelector(".bar-scope"),
  }));

  function renderConfiguration() {
    const withVtp = controls.querySelector("input:checked").value === "vtp";
    for (const group of groups) {
      const seconds = withVtp ? group.vtp : group.full;
      group.variant.textContent = withVtp ? "SCOPE + VTP" : "SCOPE with full conditioning";
      group.method.textContent = withVtp ? "SCOPE with VTP: " : "SCOPE: ";
      group.latency.textContent = seconds;
      group.bar.style.setProperty("--seconds", seconds);
    }
  }

  controls.addEventListener("change", () => {
    renderConfiguration();
    status.textContent = groups.map((group) => group.editor + ", " + group.latency.textContent + " seconds").join(". ") + ".";
  });
  renderConfiguration();
  controls.hidden = false;
}

function setupMobileNav() {
  const menu = document.querySelector(".mobile-nav");
  menu.addEventListener("click", (event) => {
    if (event.target.closest("a")) menu.open = false;
  });
  menu.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !menu.open) return;
    menu.open = false;
    menu.querySelector("summary").focus();
  });
  document.addEventListener("click", (event) => {
    if (menu.open && !menu.contains(event.target)) menu.open = false;
  });
}

function setupSectionNavigation() {
  const header = document.querySelector(".site-header");
  const sections = Array.from(document.querySelectorAll("main > section[id]"));
  const links = Array.from(header.querySelectorAll("nav a[href^='#'], .header-resource"));
  let current = "";
  let pendingFrame = null;

  function updateLocation() {
    pendingFrame = null;
    const readingLine = Math.max(header.getBoundingClientRect().bottom + 40, window.innerHeight * .28);
    let visibleSection = "";
    for (const section of sections) {
      if (section.getBoundingClientRect().top > readingLine) break;
      visibleSection = section.id;
    }
    if (visibleSection === current) return;

    current = visibleSection;
    for (const link of links) {
      const isActive = link.hash === "#" + current ||
        (current === "localization" && link.hash === "#method" && link.closest(".section-nav"));
      if (isActive) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    }
  }

  function requestLocationUpdate() {
    if (pendingFrame === null) pendingFrame = requestAnimationFrame(updateLocation);
  }

  window.addEventListener("scroll", requestLocationUpdate, { passive: true });
  window.addEventListener("resize", requestLocationUpdate, { passive: true });
  window.addEventListener("pageshow", requestLocationUpdate);
  updateLocation();
}

setupComparison();
setupSchedule();
setupBenchmarkSwitch();
setupMobileNav();
setupSectionNavigation();
