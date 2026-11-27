(() => {
  "use strict";

  const $ = selector => document.querySelector(selector);
  const grid = $("#design-grid");
  const modal = $("#preview-modal");
  const knownDesigns = [
    {
      file: "Rajasthani royal wedding invitation.png",
      title: "The Royal Garden",
      subtitle: "MEHENDI GREEN · GOLD · HERITAGE",
      alt: "Green and gold Rajasthani wedding invitation with a royal arch"
    },
    {
      file: "Royal Rajasthani wedding invitation.png",
      title: "Padharo Mhare Des",
      subtitle: "JAIPUR · RAJASTHANI WEDDING",
      alt: "Traditional Hindi wedding invitation with Rajasthani palace details"
    },
    {
      file: "राजस्थानी मायरा विवाह निमंत्रण.png",
      title: "Rajasthani Mayra",
      subtitle: "MAYRA · FAMILY CELEBRATION",
      alt: "Pink floral Hindi invitation for a Rajasthani Mayra wedding celebration"
    }
  ];
  let designs = [];
  let lastFocus = null;

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[char]);
  }

  function describeDesign(file) {
    const known = knownDesigns.find(item => item.file.toLocaleLowerCase() === file.toLocaleLowerCase());
    if (known) return known;
    const title = file.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").trim();
    return { file, title, subtitle: "WEDDING INVITATION", alt: `${title} wedding invitation design` };
  }

  function renderDesigns(files) {
    const fileOrder = new Map(knownDesigns.map((item, index) => [item.file.toLocaleLowerCase(), index]));
    designs = files.map(describeDesign).sort((a, b) => {
      const aOrder = fileOrder.has(a.file.toLocaleLowerCase()) ? fileOrder.get(a.file.toLocaleLowerCase()) : 99;
      const bOrder = fileOrder.has(b.file.toLocaleLowerCase()) ? fileOrder.get(b.file.toLocaleLowerCase()) : 99;
      return aOrder - bOrder || a.title.localeCompare(b.title);
    });

    $("#design-count").textContent = `${String(designs.length).padStart(2, "0")} ${designs.length === 1 ? "design" : "designs"}`;
    if (!designs.length) {
      grid.innerHTML = '<p class="loading-state">New wedding designs will appear here when they’re added to the Design folder.</p>';
      return;
    }

    grid.innerHTML = designs.map((design, index) => {
      const url = `Design/${encodeURIComponent(design.file)}`;
      return `<article class="design-card" style="animation-delay:${index * 70}ms">
        <button class="design-image-button" type="button" data-design-index="${index}" aria-label="Preview ${escapeHTML(design.title)}">
          <img src="${url}" alt="${escapeHTML(design.alt)}" loading="${index < 3 ? "eager" : "lazy"}">
        </button>
        <div class="design-card-caption">
          <span class="design-number">${String(index + 1).padStart(2, "0")}</span>
          <div class="design-copy"><h3>${escapeHTML(design.title)}</h3><p>${escapeHTML(design.subtitle)}</p></div>
          <span class="preview-arrow" aria-hidden="true">↗</span>
        </div>
      </article>`;
    }).join("");
  }

  async function loadDesigns() {
    try {
      const response = await fetch("Design/designs.json", { headers: { Accept: "application/json" } });
      if (!response.ok) throw new Error("Design list could not be loaded.");
      const result = await response.json();
      const files = Array.isArray(result.designs) ? result.designs.map(item => item.file).filter(Boolean) : [];
      if (!files.length) throw new Error("The collection is empty.");
      knownDesigns.splice(0, knownDesigns.length, ...result.designs.map(item => ({
        ...describeDesign(item.file), ...item
      })));
      renderDesigns(files);
    } catch (_) {
      // Keep the original three images available if the collection file is temporarily unavailable.
      renderDesigns(knownDesigns.map(item => item.file));
    }
  }

  function openPreview(index, trigger) {
    const design = designs[index];
    if (!design) return;
    lastFocus = trigger;
    const image = $("#preview-image");
    image.src = `Design/${encodeURIComponent(design.file)}`;
    image.alt = design.alt;
    $("#preview-title").textContent = design.title;
    $("#preview-caption").textContent = design.subtitle;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    $("#close-preview").focus();
  }

  function closePreview() {
    if (!modal.classList.contains("open")) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    $("#preview-image").removeAttribute("src");
    lastFocus?.focus();
  }

  grid.addEventListener("click", event => {
    const button = event.target.closest("[data-design-index]");
    if (button) openPreview(Number(button.dataset.designIndex), button);
  });
  $("#close-preview").addEventListener("click", closePreview);
  modal.querySelectorAll("[data-close-preview]").forEach(button => button.addEventListener("click", closePreview));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closePreview();
  });

  loadDesigns();
})();
