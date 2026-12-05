(function () {
  // Mobile navigation toggle
  const toggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");
  if (toggle && navLinks) {
    toggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  // Homepage category filter
  const pills = document.querySelectorAll(".pill[data-filter]");
  const cards = document.querySelectorAll(".card[data-category]");
  const countEl = document.querySelector(".post-count");

  if (pills.length && cards.length) {
    pills.forEach((pill) => {
      pill.addEventListener("click", () => {
        const filter = pill.getAttribute("data-filter");
        pills.forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");

        let visible = 0;
        cards.forEach((card) => {
          const cat = card.getAttribute("data-category");
          const show = filter === "all" || cat === filter;
          card.style.display = show ? "" : "none";
          if (show) visible++;
        });

        if (countEl) {
          countEl.textContent = `${visible} guide${visible === 1 ? "" : "s"}`;
        }
      });
    });
  }

  // Reading progress bar on article pages
  const bar = document.querySelector(".reading-progress");
  const article = document.querySelector(".prose");
  if (bar && article) {
    const updateProgress = () => {
      const rect = article.getBoundingClientRect();
      const total = article.offsetHeight - window.innerHeight * 0.6;
      const scrolled = Math.max(0, -rect.top);
      const pct = total > 0 ? Math.min(100, (scrolled / total) * 100) : 0;
      bar.style.width = `${pct}%`;
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();
  }

  // Active TOC section highlighter
  const tocLinks = document.querySelectorAll(".toc-list a");
  if (tocLinks.length && "IntersectionObserver" in window) {
    const headings = Array.from(tocLinks)
      .map((a) => document.getElementById(a.getAttribute("href").slice(1)))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            tocLinks.forEach((l) => l.classList.remove("active"));
            const active = document.querySelector(`.toc-list a[href="#${entry.target.id}"]`);
            if (active) active.classList.add("active");
          }
        });
      },
      { rootMargin: "-80px 0px -65% 0px" }
    );

    headings.forEach((h) => observer.observe(h));
  }
})();
