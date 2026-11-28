/* All examples are saved outputs served locally. */
(() => {
  "use strict";
  const $ = (query, from = document) => from.querySelector(query);
  const $$ = (query, from = document) => [...from.querySelectorAll(query)];
  const svgNS = "http://www.w3.org/2000/svg";
  const clamp = (value, min, max) => Math.max(min, Math.min(value, max));

  const compare = $("#hero-compare");
  const slider = $("#hero-range");
  const heroRoi = $("#hero-roi");
  function setSplit() {
    compare.style.setProperty("--split", `${slider.value}%`);
    slider.setAttribute("aria-valuetext", `${slider.value}% input, ${100 - Number(slider.value)}% SCOPE output`);
  }
  slider.addEventListener("input", setSplit);
  // Map the image drag to the visible divider. Retain the native range
  // input for keyboard and screen reader navigation.
  let pointer = null;
  let touchOrigin = null;
  let claimed = false;
  const moveSplit = (event) => {
    const rect = compare.getBoundingClientRect();
    slider.value = clamp(Math.round((event.clientX - rect.left) * 100 / rect.width), 1, 99);
    setSplit();
  };
  slider.addEventListener("pointerdown", (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    event.preventDefault();
    slider.focus({ preventScroll: true });
    pointer = event.pointerId;
    touchOrigin = event.pointerType === "touch" ? [event.clientX, event.clientY] : null;
    claimed = !touchOrigin;
    if (claimed) {
      slider.setPointerCapture(pointer);
      moveSplit(event);
    }
  });
  slider.addEventListener("pointermove", (event) => {
    if (event.pointerId !== pointer) return;
    if (!claimed && touchOrigin) {
      const horizontal = Math.abs(event.clientX - touchOrigin[0]);
      const vertical = Math.abs(event.clientY - touchOrigin[1]);
      if (horizontal < 7 || horizontal < vertical) return;
      claimed = true;
      slider.setPointerCapture(pointer);
    }
    if (claimed) moveSplit(event);
  });
  slider.addEventListener("pointerup", (event) => {
    if (event.pointerId !== pointer) return;
    if (claimed || (touchOrigin && Math.hypot(event.clientX - touchOrigin[0], event.clientY - touchOrigin[1]) < 7)) {
      moveSplit(event);
    }
    pointer = null;
    touchOrigin = null;
    claimed = false;
  });
  slider.addEventListener("pointercancel", () => { pointer = null; touchOrigin = null; claimed = false; });
  setSplit();
  heroRoi.addEventListener("click", () => {
    const showing = heroRoi.getAttribute("aria-pressed") === "true";
    heroRoi.setAttribute("aria-pressed", String(!showing));
    heroRoi.querySelector("span").textContent = showing ? "Show ROI" : "Hide ROI";
    compare.classList.toggle("roi-active", !showing);
    slider.hidden = !showing;
  });

  const cases = window.SCOPE_CASES;
  const tabs = $$("[data-example]");
  const panel = $("#example-panel");
  const method = $("#demo-method");
  const source = $("#demo-source");
  const output = $("#demo-output");
  const demoRoi = $("#demo-roi");
  const demoRoiBtn = $("#demo-roi-btn");
  let showRoi = true;
  let chosen = cases[0];
  const methodNames = {
    scope: "SCOPE",
    scope_vtp: "SCOPE + VTP",
    vanilla: "Vanilla (dense)",
    regione: "RegionE",
    teacache: "TeaCache",
    ras: "RAS",
  };
  const methodNotes = {
    scope: "SCOPE guides regional computation using the predicted ROI with full conditioning.",
    scope_vtp: "SCOPE + VTP also prunes visual conditioning tokens while protecting the ROI.",
    vanilla: "Vanilla uses the dense editor with the same prompt, checkpoint, and seed.",
    regione: "Native RegionE derives its computation region during denoising.",
    teacache: "TeaCache reuses computation across denoising steps.",
    ras: "RAS prioritizes tokens using its region-adaptive sampling schedule.",
  };
  const examplesPath = "assets/examples/";
  const sourceAlts = {
    qwen: "A person behind a silver laptop case covered with stickers.",
    step1x: "A person holding a cake with unlit candles.",
    flux: "A forest path beside a cabin before editing.",
  };

  function setFrame(frame, kind) {
    const [width, height] = chosen.sizes[kind];
    const img = $("img", frame);
    $(".full-frame", frame).style.setProperty("--im-aspect", width / height);
    img.width = width;
    img.height = height;
    img.src = `${examplesPath}${chosen.id}/${kind}.webp`;
    img.alt = kind === "input" ? sourceAlts[chosen.id] : `${methodNames[kind]} output for “${chosen.prompt}”.`;
    frame.classList.toggle("portrait", height > width);
  }

  function drawBoxes(boxes) {
    const rects = [];
    for (const cls of ["roi-shadow", "roi-box"]) {
      for (const [x0, y0, x1, y1] of boxes) {
        const rect = document.createElementNS(svgNS, "rect");
        for (const [name, value] of Object.entries({x:x0, y:y0, width:x1 - x0, height:y1 - y0, class:cls})) {
          rect.setAttribute(name, String(value));
        }
        rects.push(rect);
      }
    }
    demoRoi.replaceChildren(...rects);
  }

  function drawOutput() {
    setFrame(output, method.value);
    $("#demo-note").textContent = `${methodNotes[method.value]} ${showRoi ? "The red outline is SCOPE’s saved prediction." : "Use Show ROI to inspect SCOPE’s saved prediction."}`;
  }

  function showExample(id, focus = false) {
    chosen = cases.find((item) => item.id === id);
    for (const tab of tabs) {
      const active = tab.dataset.example === id;
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
      if (active) {
        panel.setAttribute("aria-labelledby", tab.id);
        if (focus) tab.focus();
      }
    }
    const oldMethod = method.value;
    method.replaceChildren(...chosen.methods.map((name) => new Option(methodNames[name], name)));
    method.value = chosen.methods.includes(oldMethod) ? oldMethod : "scope";
    $("#demo-category").textContent = `${chosen.dataset} / ${chosen.task}`;
    $("#demo-prompt").textContent = `“${chosen.prompt}”`;
    setFrame(source, "input");
    drawBoxes(chosen.boxes);
    drawOutput();
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => showExample(tab.dataset.example));
    tab.addEventListener("keydown", (event) => {
      const next = { ArrowRight: (index + 1) % tabs.length, ArrowLeft: (index + tabs.length - 1) % tabs.length, Home: 0, End: tabs.length - 1 }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      showExample(tabs[next].dataset.example, true);
    });
  });
  method.addEventListener("change", drawOutput);
  demoRoiBtn.addEventListener("click", () => {
    showRoi = !showRoi;
    demoRoiBtn.setAttribute("aria-pressed", String(showRoi));
    demoRoiBtn.querySelector("span").textContent = showRoi ? "Hide ROI" : "Show ROI";
    demoRoi.toggleAttribute("hidden", !showRoi);
    drawOutput();
  });
  showExample(chosen.id);

  // Benchmark means as reported in Table 1 of the submitted manuscript.
  const data = {
    step1x: { scope: [21.14, 3.15], vtp: [20.38, 3.27] },
    qwen: { scope: [36.84, 2.96], vtp: [36.12, 3.02] },
    flux: { scope: [12.40, 2.65], vtp: [12.40, 2.65] },
  };
  $$("[name='chart-mode']").forEach((radio) => {
    radio.addEventListener("change", () => {
      const mode = radio.value;
      for (const group of $$("[data-chart]")) {
        const [seconds, speedup] = data[group.dataset.chart][mode];
        $(".scope-latency", group).textContent = seconds.toFixed(2);
        $(".speed-value", group).textContent = `${speedup.toFixed(2)}×`;
        $(".bar.green", group).style.setProperty("--bar", `${seconds * 100 / 110}%`);
      }
      $("#chart-variant").textContent = mode === "vtp" ? "SCOPE + VTP where available" : "SCOPE";
      $("#chart-note").textContent = mode === "vtp"
        ? "VTP is used on Step1X-Edit and Qwen-Image-Edit. FLUX.1 Kontext keeps full conditioning."
        : "SCOPE with full conditioning on all three editors.";
    });
  });

  const release = window.SCOPE_SITE || {};
  function httpUrl(value) {
    if (typeof value !== "string" || !value.trim()) return null;
    try {
      const url = new URL(value.trim());
      return ["https:", "http:"].includes(url.protocol) && !url.username && !url.password ? url.href : null;
    } catch {
      return null;
    }
  }
  for (const name of ["paper", "code", "demo"]) {
    const href = httpUrl(release[`${name}Url`]);
    if (!href) continue;
    const row = $(`[data-resource="${name}"]`);
    const link = $(".resource-button", row);
    const status = $(".resource-status", row);
    link.href = href;
    link.hidden = false;
    row.hidden = false;
    if (status) status.hidden = true;
    if (name === "paper") {
      const heroPaper = $("[data-hero-paper]");
      heroPaper.href = href;
      heroPaper.hidden = false;
    }
    if (name === "code") {
      const nav = $("[data-nav-code]");
      nav.href = href;
      $("span:last-child", nav).textContent = "Code";
    }
  }
  const authors = Array.isArray(release.authors)
    ? release.authors.filter((author) => typeof author === "string" && author.trim()).map((author) => author.trim())
    : [];
  if (authors.length) {
    const authorLine = $("[data-authors]");
    authorLine.textContent = authors.join(" · ");
    authorLine.hidden = false;
  }
  const nextResources = ["paper", "code"].filter((name) => !httpUrl(release[`${name}Url`]));
  if (nextResources.length < 2) {
    $(".release-grid > div > p:last-child").textContent = nextResources.length
      ? `The ${nextResources[0]} will be linked here when it’s available.`
      : "Explore the preprint and implementation.";
  }
  document.documentElement.classList.remove("no-js");
})();
