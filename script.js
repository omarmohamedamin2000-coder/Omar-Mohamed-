/* =========================================================
   OMAR MOHAMED PORTFOLIO
   Main JavaScript
========================================================= */


/* =========================================================
   DOM READY
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

  initNavigation();
  initLanguage();
  initSignalAnimation();
  initCounters();
  initReveal();
  initContactForm();
  initProjectFilter();
  setActivePage();

});


/* =========================================================
   MOBILE NAVIGATION
========================================================= */

function initNavigation() {

  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");

  if (!navToggle || !navLinks) {
    return;
  }

  navToggle.addEventListener("click", () => {

    const isOpen =
      navLinks.classList.toggle("open");

    navToggle.classList.toggle(
      "active",
      isOpen
    );

    navToggle.setAttribute(
      "aria-expanded",
      String(isOpen)
    );

  });


  const links =
    navLinks.querySelectorAll("a");

  links.forEach(link => {

    link.addEventListener("click", () => {

      navLinks.classList.remove("open");

      navToggle.classList.remove("active");

      navToggle.setAttribute(
        "aria-expanded",
        "false"
      );

    });

  });


  document.addEventListener(
    "keydown",
    event => {

      if (event.key !== "Escape") {
        return;
      }

      navLinks.classList.remove("open");

      navToggle.classList.remove("active");

      navToggle.setAttribute(
        "aria-expanded",
        "false"
      );

    }
  );

}


/* =========================================================
   LANGUAGE SYSTEM
========================================================= */

function initLanguage() {

  const languageButtons =
    document.querySelectorAll(
      ".lang-toggle [data-lang]"
    );

  if (!languageButtons.length) {
    return;
  }

  let currentLanguage = "en";

  try {

    currentLanguage =
      localStorage.getItem("site-lang") || "en";

  } catch (error) {

    currentLanguage = "en";

  }

  applyLanguage(currentLanguage);


  languageButtons.forEach(button => {

    button.addEventListener(
      "click",
      () => {

        const language =
          button.dataset.lang;

        applyLanguage(language);

      }
    );

  });

}


/* =========================================================
   APPLY LANGUAGE
========================================================= */

function applyLanguage(language) {

  const validLanguage =
    language === "ar"
      ? "ar"
      : "en";


  document.documentElement.setAttribute(
    "lang",
    validLanguage
  );


  document.documentElement.setAttribute(
    "dir",
    validLanguage === "ar"
      ? "rtl"
      : "ltr"
  );


  /* ---------------------------------------------
     Translate normal elements
  --------------------------------------------- */

  const translatable =
    document.querySelectorAll(
      "[data-en][data-ar]"
    );

  translatable.forEach(element => {

    const english =
      element.dataset.en;

    const arabic =
      element.dataset.ar;

    if (
      typeof english !== "string" ||
      typeof arabic !== "string"
    ) {
      return;
    }

    element.textContent =
      validLanguage === "ar"
        ? arabic
        : english;

  });


  /* ---------------------------------------------
     Translate placeholders
  --------------------------------------------- */

  const placeholders =
    document.querySelectorAll(
      "[data-en-ph][data-ar-ph]"
    );

  placeholders.forEach(element => {

    element.placeholder =
      validLanguage === "ar"
        ? element.dataset.arPh
        : element.dataset.enPh;

  });


  /* ---------------------------------------------
     Active language
  --------------------------------------------- */

  const languageButtons =
    document.querySelectorAll(
      ".lang-toggle [data-lang]"
    );

  languageButtons.forEach(button => {

    button.classList.toggle(
      "active",
      button.dataset.lang === validLanguage
    );

  });


  /* ---------------------------------------------
     Save preference
  --------------------------------------------- */

  try {

    localStorage.setItem(
      "site-lang",
      validLanguage
    );

  } catch (error) {

    console.warn(
      "Language preference could not be saved."
    );

  }

}


/* =========================================================
   SIGNAL LINE
========================================================= */

function initSignalAnimation() {

  const lines =
    document.querySelectorAll(
      ".signal-line"
    );

  lines.forEach(line => {

    const pulses =
      line.querySelectorAll(
        ".pulse"
      );

    pulses.forEach((pulse, index) => {

      pulse.style.animationDelay =
        `${index * 2.7}s`;

    });

  });

}


/* =========================================================
   COUNTERS
========================================================= */

function initCounters() {

  const counters =
    document.querySelectorAll(
      ".counter"
    );

  if (!counters.length) {
    return;
  }


  const observer =
    new IntersectionObserver(
      entries => {

        entries.forEach(entry => {

          if (!entry.isIntersecting) {
            return;
          }

          animateCounter(
            entry.target
          );

          observer.unobserve(
            entry.target
          );

        });

      },
      {
        threshold: 0.55
      }
    );


  counters.forEach(counter => {

    observer.observe(counter);

  });

}


/* =========================================================
   COUNTER ANIMATION
========================================================= */

function animateCounter(element) {

  const target =
    Number(
      element.dataset.target
    );

  if (!Number.isFinite(target)) {
    return;
  }


  const duration = 1100;

  const start =
    performance.now();


  function tick(now) {

    const elapsed =
      now - start;

    const progress =
      Math.min(
        elapsed / duration,
        1
      );

    const eased =
      1 -
      Math.pow(
        1 - progress,
        3
      );

    const value =
      Math.floor(
        target * eased
      );


    element.textContent =
      String(value).padStart(
        2,
        "0"
      );


    if (progress < 1) {

      requestAnimationFrame(
        tick
      );

    } else {

      element.textContent =
        String(target).padStart(
          2,
          "0"
        );

    }

  }


  requestAnimationFrame(tick);

}


/* =========================================================
   SCROLL REVEAL
========================================================= */

function initReveal() {

  const elements =
    document.querySelectorAll(
      ".reveal"
    );

  if (!elements.length) {
    return;
  }


  const reducedMotion =
    window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;


  if (reducedMotion) {

    elements.forEach(
      element => {

        element.classList.add(
          "is-visible"
        );

      }
    );

    return;

  }


  const observer =
    new IntersectionObserver(
      entries => {

        entries.forEach(entry => {

          if (!entry.isIntersecting) {
            return;
          }

          entry.target.classList.add(
            "is-visible"
          );

          observer.unobserve(
            entry.target
          );

        });

      },
      {
        threshold: 0.12,
        rootMargin:
          "0px 0px -40px 0px"
      }
    );


  elements.forEach(element => {

    observer.observe(element);

  });

}


/* =========================================================
   CONTACT FORM
========================================================= */

function initContactForm() {

  const form =
    document.getElementById(
      "contactForm"
    );

  if (!form) {
    return;
  }


  form.addEventListener(
    "submit",
    event => {

      event.preventDefault();


      const name =
        document
          .getElementById("name")
          ?.value
          .trim();


      const email =
        document
          .getElementById("email")
          ?.value
          .trim();


      const message =
        document
          .getElementById("message")
          ?.value
          .trim();


      if (
        !name ||
        !email ||
        !message
      ) {

        alert(
          "Please fill in all fields."
        );

        return;

      }


      const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


      if (
        !emailPattern.test(email)
      ) {

        alert(
          "Please enter a valid email address."
        );

        return;

      }


      const subject =
        encodeURIComponent(
          `Portfolio Contact from ${name}`
        );


      const body =
        encodeURIComponent(
`Name: ${name}

Email: ${email}

Message:

${message}`
        );


      const mailto =
        `mailto:omarmohamedamin2000@gmail.com?subject=${subject}&body=${body}`;


      window.location.href =
        mailto;

    }
  );

}


/* =========================================================
   PROJECT FILTER
========================================================= */

function initProjectFilter() {

  const filterButtons =
    document.querySelectorAll(
      ".filter-btn"
    );


  const projectCards =
    document.querySelectorAll(
      ".project-list .project-card"
    );


  if (
    !filterButtons.length ||
    !projectCards.length
  ) {
    return;
  }


  filterButtons.forEach(button => {

    button.addEventListener(
      "click",
      () => {

        const selectedFilter =
          button.dataset.filter;


        /* ---------------------------------------------
           Active button
        --------------------------------------------- */

        filterButtons.forEach(btn => {

          btn.classList.remove(
            "active"
          );

          btn.setAttribute(
            "aria-selected",
            "false"
          );

        });


        button.classList.add(
          "active"
        );


        button.setAttribute(
          "aria-selected",
          "true"
        );


        /* ---------------------------------------------
           Filter projects
        --------------------------------------------- */

        projectCards.forEach(card => {

          const category =
            card.dataset.category;


          const shouldShow =
            selectedFilter === "all" ||
            category === selectedFilter;


          if (shouldShow) {

            card.classList.remove(
              "filter-hidden"
            );


            card.classList.remove(
              "filter-visible"
            );


            void card.offsetWidth;


            card.classList.add(
              "filter-visible"
            );

          } else {

            card.classList.remove(
              "filter-visible"
            );


            card.classList.add(
              "filter-hidden"
            );

          }

        });

      }
    );

  });


  /* ---------------------------------------------
     Initial state
  --------------------------------------------- */

  filterButtons.forEach(button => {

    const isActive =
      button.dataset.filter === "all";


    button.setAttribute(
      "aria-selected",
      String(isActive)
    );

  });


  projectCards.forEach(card => {

    card.classList.add(
      "filter-visible"
    );

  });

}


/* =========================================================
   ACTIVE PAGE
========================================================= */

function setActivePage() {

  const current =
    window.location.pathname
      .split("/")
      .pop()
      .toLowerCase();


  const links =
    document.querySelectorAll(
      ".nav-links a"
    );


  links.forEach(link => {

    const href =
      link
        .getAttribute("href")
        ?.split("/")
        .pop()
        .toLowerCase();


    if (!href) {
      return;
    }


    if (
      href === current ||
      (
        current === "" &&
        href === "index.html"
      )
    ) {

      link.setAttribute(
        "aria-current",
        "page"
      );

    }

  });

}