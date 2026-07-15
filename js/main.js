/* ==========================================================================
   SaarGlanz — Interactivity
   Header scroll · Mobile nav · Quote modal · FAQ accordion · Scroll reveal
   ========================================================================== */
(function () {
  "use strict";

  /* -------------------- Header shrink on scroll -------------------- */
  const header = document.querySelector(".site-header");
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 40);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* -------------------- Mobile navigation -------------------- */
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    links.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      })
    );
  }

  /* -------------------- Quote / offer modal -------------------- */
  const overlay = document.getElementById("quote-modal");
  const form = document.getElementById("quote-form");
  const formWrap = document.getElementById("quote-form-wrap");
  const successWrap = document.getElementById("quote-success");
  let lastFocused = null;

  function openModal(context) {
    if (!overlay) return;
    lastFocused = document.activeElement;
    // Reset to form view each open
    if (formWrap && successWrap) {
      formWrap.classList.remove("hidden");
      successWrap.classList.add("hidden");
    }
    // Prefill service context if a trigger provides it
    const serviceSelect = document.getElementById("q-service");
    if (serviceSelect && context) {
      for (const opt of serviceSelect.options) {
        if (opt.value === context) serviceSelect.value = context;
      }
    }
    overlay.classList.add("open");
    overlay.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    const first = overlay.querySelector("input, select, button");
    if (first) setTimeout(() => first.focus(), 120);
  }

  function closeModal() {
    if (!overlay) return;
    overlay.classList.remove("open");
    overlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }

  // Any element with data-open-modal triggers the modal
  document.querySelectorAll("[data-open-modal]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      openModal(el.getAttribute("data-service") || "");
    });
  });

  if (overlay) {
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay || e.target.hasAttribute("data-close-modal")) {
        closeModal();
      }
    });
    document.querySelectorAll("[data-close-modal]").forEach((el) =>
      el.addEventListener("click", closeModal)
    );
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && overlay.classList.contains("open")) closeModal();
    });
  }

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (formWrap && successWrap) {
        formWrap.classList.add("hidden");
        successWrap.classList.remove("hidden");
      }
      form.reset();
    });
  }

  /* -------------------- FAQ accordion -------------------- */
  document.querySelectorAll(".acc-item").forEach((item) => {
    const trigger = item.querySelector(".acc-trigger");
    const panel = item.querySelector(".acc-panel");
    if (!trigger || !panel) return;
    trigger.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");
      // Close siblings
      item.parentElement.querySelectorAll(".acc-item.open").forEach((sib) => {
        if (sib !== item) {
          sib.classList.remove("open");
          sib.querySelector(".acc-panel").style.maxHeight = null;
          sib.querySelector(".acc-trigger").setAttribute("aria-expanded", "false");
        }
      });
      if (isOpen) {
        item.classList.remove("open");
        panel.style.maxHeight = null;
        trigger.setAttribute("aria-expanded", "false");
      } else {
        item.classList.add("open");
        panel.style.maxHeight = panel.scrollHeight + "px";
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });

  /* -------------------- Scroll reveal -------------------- */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }

  /* -------------------- Footer year -------------------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
