(function () {
  "use strict";
  const root = document.documentElement;
  const themeBtn = document.getElementById("themeToggle");
  const saved = localStorage.getItem("xui-theme");

  if (saved) {
    root.setAttribute("data-theme", saved);
  }

  themeBtn.addEventListener("click", function () {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("xui-theme", next);
  });
  const menuToggle = document.getElementById("menuToggle");
  const sidebar = document.getElementById("sidebar");
  const backdrop = document.getElementById("backdrop");
  let lastFocused = null;

  function openSidebar() {
    lastFocused = document.activeElement;
    sidebar.classList.add("open");
    backdrop.classList.add("show");
    menuToggle.setAttribute("aria-expanded", "true");
    const firstLink = sidebar.querySelector("nav a");
    if (firstLink) firstLink.focus();
  }

  function closeSidebar() {
    sidebar.classList.remove("open");
    backdrop.classList.remove("show");
    menuToggle.setAttribute("aria-expanded", "false");
    if (lastFocused && typeof lastFocused.focus === "function")
      lastFocused.focus();
  }

  menuToggle.addEventListener("click", function () {
    if (sidebar.classList.contains("open")) closeSidebar();
    else openSidebar();
  });

  backdrop.addEventListener("click", closeSidebar);

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && sidebar.classList.contains("open"))
      closeSidebar();
  });
  sidebar.addEventListener("keydown", function (e) {
    if (e.key !== "Tab") return;
    if (!sidebar.classList.contains("open")) return;
    if (window.innerWidth > 900) return;
    const focusables = sidebar.querySelectorAll(
      'a, button, [tabindex]:not([tabindex="-1"])',
    );
    if (focusables.length === 0) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });

  sidebar.querySelectorAll("nav a").forEach(function (link) {
    link.addEventListener("click", function () {
      if (window.innerWidth <= 900 && sidebar.classList.contains("open"))
        closeSidebar();
    });
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 900 && sidebar.classList.contains("open"))
      closeSidebar();
  });
  const navLinks = document.querySelectorAll("nav a");
  const sections = [];

  navLinks.forEach(function (link) {
    const href = link.getAttribute("href");
    if (href && href.startsWith("#")) {
      const target = document.querySelector(href);
      if (target) sections.push({ link: link, section: target });
    }
  });

  function setActive() {
    if (sections.length === 0) return;
    let current = sections[0];
    const y = window.scrollY + 120;
    sections.forEach(function (item) {
      if (item.section.offsetTop <= y) current = item;
    });
    navLinks.forEach(function (l) {
      l.classList.remove("active");
    });
    if (current) current.link.classList.add("active");
  }

  window.addEventListener("scroll", setActive, { passive: true });
  setActive();
  const copyStatus = document.getElementById("copy-status");

  document.querySelectorAll(".copy-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const text = btn.getAttribute("data-copy");
      if (!text) return;

      function finish() {
        btn.textContent = "Copied!";
        btn.classList.add("copied");
        if (copyStatus) copyStatus.textContent = "Copied to clipboard";
        setTimeout(function () {
          btn.textContent = "Copy";
          btn.classList.remove("copied");
          if (copyStatus) copyStatus.textContent = "";
        }, 2000);
      }

      function fallback() {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand("copy");
          finish();
        } catch (e) {
          /* ignore */
        }
        document.body.removeChild(ta);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(finish).catch(fallback);
      } else {
        fallback();
      }
    });
  });
  const routeSvg = document.querySelector(".route-svg");
  if (routeSvg) {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (!reducedMotion && "IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.25 },
      );
      observer.observe(routeSvg);
    } else {
      routeSvg.classList.add("is-visible");
    }
  }
})();
