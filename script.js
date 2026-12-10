/* ==========================================================================
   SOPHYA'S PORTFOLIO - JAVASCRIPT
   Features:
   1. Mobile hamburger menu toggle
   2. Smooth scrolling navigation
   3. Gentle fade-in animation on scroll
   ========================================================================== */

// Wait until the HTML page is completely loaded
document.addEventListener("DOMContentLoaded", function () {

  // ------------------------------------------------------------------------
  // 1. MOBILE HAMBURGER MENU
  // ------------------------------------------------------------------------
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  const allNavLinks = document.querySelectorAll(".nav-link");

  menuToggle.addEventListener("click", function () {
    // Add or remove the "open" class to show/hide the menu on mobile
    navLinks.classList.toggle("open");

    // Update aria-expanded so screen readers know if the menu is open
    const isOpen = navLinks.classList.contains("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  // ------------------------------------------------------------------------
  // 2. SMOOTH SCROLLING NAVIGATION
  // ------------------------------------------------------------------------
  allNavLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
      const targetId = link.getAttribute("href");

      // Only handle internal section links that start with "#"
      if (targetId && targetId.startsWith("#")) {
        event.preventDefault();
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
          targetSection.scrollIntoView({ behavior: "smooth" });
        }

        // Close the mobile menu after clicking a link
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      }
    });
  });

  // ------------------------------------------------------------------------
  // 3. SCROLL-REVEAL ANIMATIONS (Fade-in on scroll)
  // ------------------------------------------------------------------------
  const revealElements = document.querySelectorAll(".reveal");

  // Use IntersectionObserver if the browser supports it
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            // Stop watching once the element has appeared
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealElements.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    // Fallback for very old browsers: show everything immediately
    revealElements.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }
});
