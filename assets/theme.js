(() => {
  const STORAGE_KEY = "color-scheme";
  const meta = document.querySelector('meta[name="color-scheme"]');

  function getStored() {
    try {
      const val = localStorage.getItem(STORAGE_KEY);
      return val === "light" || val === "dark" ? val : "system";
    } catch {
      return "system";
    }
  }

  function applyTheme(mode) {
    if (meta) {
      meta.content = mode === "system" ? "light dark" : mode;
    }
    try {
      if (mode === "system") {
        localStorage.removeItem(STORAGE_KEY);
      } else {
        localStorage.setItem(STORAGE_KEY, mode);
      }
    } catch {
      // Ignore storage errors (e.g., restricted browsing mode)
    }
    document.querySelectorAll(".theme-btn").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.theme === mode));
    });
  }

  applyTheme(getStored());

  document.querySelectorAll(".theme-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.dataset.theme || "system";
      applyTheme(next);
    });
  });

  window.addEventListener("storage", (e) => {
    if (e.key === STORAGE_KEY) {
      applyTheme(getStored());
    }
  });

  // One-click copy page or anchor URL buttons for CNA reference replies
  document.querySelectorAll(".copy-anchor-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const anchor = btn.dataset.anchor || "";
      const url = btn.dataset.copyPage === "true" || !anchor
        ? `${location.origin}${location.pathname}`
        : `${location.origin}${location.pathname}#${anchor}`;
      const orig = btn.textContent;
      try {
        await navigator.clipboard.writeText(url);
        btn.dataset.copied = "true";
        btn.textContent = "Copied URL";
        setTimeout(() => {
          btn.dataset.copied = "false";
          btn.textContent = orig;
        }, 1600);
      } catch {
        prompt("Copy advisory URL:", url);
      }
    });
  });

  // Active TOC highlight using IntersectionObserver
  const tocLinks = Array.from(document.querySelectorAll(".toc-list a[href^='#']"));
  if (tocLinks.length > 0 && "IntersectionObserver" in window) {
    const map = new Map();
    tocLinks.forEach((link) => {
      const id = link.getAttribute("href").slice(1);
      map.set(id, link);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((en) => en.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length === 0) return;
        const activeId = visible[0].target.id;
        tocLinks.forEach((l) => l.classList.remove("active"));
        const activeLink = map.get(activeId);
        if (activeLink) activeLink.classList.add("active");
      },
      { rootMargin: "-12% 0px -70% 0px", threshold: [0, 0.1] }
    );

    map.forEach((_, id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
  }
})();
