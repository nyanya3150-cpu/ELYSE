// ==========================
// CONCEPT IMAGE ANIMATION
// ==========================

const conceptImage = document.querySelector(".concept-image");

if (conceptImage) {
  const conceptObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        conceptObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.2
  });

  conceptObserver.observe(conceptImage);
}

// ==========================
// DESIGN IMAGE ANIMATION
// ==========================

const designImage = document.querySelector(".design-image");

if (designImage) {
  const designObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        designObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.2
  });

  designObserver.observe(designImage);
}

// ==========================
// TOP PAGE COMMON REVEAL
// ==========================

const topRevealTargets = document.querySelectorAll(".top-reveal");

if (topRevealTargets.length > 0) {
  const topRevealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.14
  });

  topRevealTargets.forEach((el) => topRevealObserver.observe(el));
}

// ==========================
// TOP PAGE SCROLL REVEAL
// ==========================
(function () {
  const revealEls = document.querySelectorAll(".top-reveal");
  if (!revealEls.length) return;

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px"
    }
  );

  revealEls.forEach((el) => observer.observe(el));
})();


// ==========================
// MOBILE HAMBURGER MENU
// ==========================
(function () {
  const hamburger = document.querySelector(".hamburger");
  const mobileMenu = document.querySelector(".mobile-menu");
  if (!hamburger || !mobileMenu) return;

  const menuLinks = mobileMenu.querySelectorAll("a");

  function setMenuState(isOpen) {
    hamburger.classList.toggle("is-open", isOpen);
    mobileMenu.classList.toggle("is-open", isOpen);
    hamburger.setAttribute("aria-expanded", String(isOpen));
    mobileMenu.setAttribute("aria-hidden", String(!isOpen));
    document.body.style.overflow = isOpen ? "hidden" : "";
  }

  hamburger.addEventListener("click", () => {
    const isOpen = !mobileMenu.classList.contains("is-open");
    setMenuState(isOpen);
  });

  menuLinks.forEach((link) => {
    link.addEventListener("click", () => {
      setMenuState(false);
    });
  });
})();

document.addEventListener("DOMContentLoaded", () => {
  const targets = document.querySelectorAll(".property-concept .top-reveal");
  if (!targets.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  targets.forEach((el) => observer.observe(el));
});