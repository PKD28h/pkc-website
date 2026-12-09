
// ============================================
// PRINCE KELLY CREATIVE
// SHARED WEBSITE INTERACTIONS
// ============================================


// 1. MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

function closeMobileMenu() {
  if (!menuToggle || !navMenu) return;

  navMenu.classList.remove("open");

  menuToggle.textContent = "☰";
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
}

if (menuToggle && navMenu) {

  menuToggle.addEventListener("click", () => {

    const isOpen = navMenu.classList.toggle("open");

    menuToggle.textContent = isOpen ? "✕" : "☰";

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );

    if (isOpen) {
      const header = document.querySelector(".header");

      if (header) {
        header.classList.remove("header--hidden");
      }
    }
  });

  navMenu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMobileMenu);
  });

  document.addEventListener("click", event => {

    const clickedInsideMenu = navMenu.contains(event.target);
    const clickedToggle = menuToggle.contains(event.target);

    if (!clickedInsideMenu && !clickedToggle) {
      closeMobileMenu();
    }
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeMobileMenu();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
      closeMobileMenu();
    }
  });
}


// 2. HEADER — HIDE ON SCROLL DOWN, SHOW ON SCROLL UP

const header = document.querySelector(".header");

if (header) {

  let previousScrollPosition = window.scrollY;

  const scrollThreshold = 8;
  const topThreshold = 80;

  window.addEventListener("scroll", () => {

    const currentScrollPosition = window.scrollY;

    const mobileMenuOpen =
      navMenu && navMenu.classList.contains("open");

    if (currentScrollPosition <= topThreshold) {

      header.classList.remove("header--hidden");

      previousScrollPosition = currentScrollPosition;

      return;
    }

    if (mobileMenuOpen) {

      header.classList.remove("header--hidden");

      previousScrollPosition = currentScrollPosition;

      return;
    }

    const scrollDifference =
      currentScrollPosition - previousScrollPosition;

    if (Math.abs(scrollDifference) < scrollThreshold) {
      return;
    }

    if (scrollDifference > 0) {
      header.classList.add("header--hidden");
    } else {
      header.classList.remove("header--hidden");
    }

    previousScrollPosition = currentScrollPosition;

  }, { passive: true });

}


// 3. BACK TO TOP

document.addEventListener("click", event => {

  const backToTopLink = event.target.closest(
    ".footer-back-top, .svc-back-top, .contact-back-top, .about-back-top"
  );

  if (!backToTopLink) return;

  event.preventDefault();

  window.scrollTo({
    top: 0,
    left: 0,
    behavior: "smooth"
  });

});


// 4. SCROLL REVEAL

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add("visible");

          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12
    }
  );

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });

} else {

  revealElements.forEach(element => {
    element.classList.add("visible");
  });
}


// 5. AUTOMATIC FOOTER YEAR

const currentYear = new Date().getFullYear();

document.querySelectorAll("#year, #servicesYear").forEach(element => {
  element.textContent = currentYear;
});


// 6. CHRISTMAS LIGHTS — RANDOM FLASH TIMING

const christmasBulbs = document.querySelectorAll(
  ".christmas-lights svg ellipse"
);

christmasBulbs.forEach(bulb => {

  bulb.style.animationDelay =
    `${Math.random() * 2}s`;

});


// ============================================
// 7. PKC CHRISTMAS WELCOME POPUP
// ACCESSIBILITY-IMPROVED VERSION
// ============================================

(function initialisePKCPopup() {

  const currentPath = window.location.pathname;

  const isHomepage =
    currentPath.endsWith("/") ||
    /\/index\.html$/i.test(currentPath);

  if (!isHomepage) return;


  const promotionEnd = new Date(2027, 0, 1, 0, 0, 0);

  if (new Date() >= promotionEnd) return;


  const sessionKey = "pkcChristmasPopupShown";

  try {
    if (sessionStorage.getItem(sessionKey) === "true") {
      return;
    }
  } catch (error) {
    // Continue if browser storage is unavailable.
  }


  const popupMarkup = `
    <div
      class="pkc-popup"
      id="pkcChristmasPopup"
      aria-hidden="true"
      inert
    >

      <div
        class="pkc-popup-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pkcPopupTitle"
        aria-describedby="pkcPopupDescription"
      >

        <button
          class="pkc-popup-close"
          id="pkcPopupClose"
          type="button"
          aria-label="Close welcome popup"
        >
          &times;
        </button>

        <div class="pkc-popup-art">

          <div class="pkc-popup-art-caption">

            <span>CREATIVITY THAT CONNECTS</span>

            <h3>
              Make Your Brand
              Impossible to Ignore.
            </h3>

          </div>

        </div>

        <div class="pkc-popup-content">

          <div class="pkc-popup-brand">

            <img
              src="images/prince-kelly-creative-logo-new.png"
              alt=""
            >

            <span>PRINCE KELLY CREATIVE</span>

          </div>

          <span class="pkc-popup-welcome">
            A Special Welcome
          </span>

          <h2 id="pkcPopupTitle">
            Welcome to a World of Creative Possibilities.
          </h2>

          <p
            class="pkc-popup-intro"
            id="pkcPopupDescription"
          >
            We're glad you're here. Let's give your ideas
            the professional look and attention they deserve.
          </p>

          <div class="pkc-popup-offer">

            <span class="pkc-popup-offer-label">
              THE CHRISTMAS DESIGN OFFER
            </span>

            <div class="pkc-popup-discount">
              20<span>% OFF</span>
            </div>

            <span class="pkc-popup-offer-note">
              Get 20% off your design orders this festive season.
            </span>

          </div>

          <a
            href="contact.html"
            class="pkc-popup-button"
            id="pkcPopupBooking"
          >
            BOOK YOUR DESIGN
          </a>

          <p class="pkc-popup-expiry">
            A little festive extra · Offer ends December 31, 2026
          </p>

        </div>

      </div>

    </div>
  `;


  document.body.insertAdjacentHTML("beforeend", popupMarkup);


  const popup = document.getElementById("pkcChristmasPopup");
  const closeButton = document.getElementById("pkcPopupClose");
  const bookingButton = document.getElementById("pkcPopupBooking");
  const popupDialog = popup.querySelector(".pkc-popup-dialog");

  let previouslyFocusedElement = null;
  let originalBodyOverflow = "";


  function openPopup() {

    previouslyFocusedElement = document.activeElement;
    originalBodyOverflow = document.body.style.overflow;

    // Allow interaction before making the popup visible.
    popup.inert = false;
    popup.setAttribute("aria-hidden", "false");

    popup.classList.add("is-visible");

    document.body.style.overflow = "hidden";

    try {
      sessionStorage.setItem(sessionKey, "true");
    } catch (error) {
      // Popup still works if browser storage is unavailable.
    }

    closeButton.focus();
  }


  function closePopup() {

    // FIRST: Move keyboard focus outside the popup.
    if (
      previouslyFocusedElement &&
      previouslyFocusedElement !== document.body &&
      !popup.contains(previouslyFocusedElement) &&
      typeof previouslyFocusedElement.focus === "function"
    ) {

      previouslyFocusedElement.focus();

    } else {

      // Fallback: move focus to the main page content.
      const mainContent = document.querySelector("main");

      if (mainContent) {
        mainContent.setAttribute("tabindex", "-1");
        mainContent.focus();
      }
    }

    // THEN: Hide the popup and prevent interaction.
    popup.classList.remove("is-visible");

    popup.inert = true;
    popup.setAttribute("aria-hidden", "true");

    document.body.style.overflow = originalBodyOverflow;

  }


  closeButton.addEventListener("click", closePopup);


  popup.addEventListener("click", event => {

    if (event.target === popup) {
      closePopup();
    }

  });


  document.addEventListener("keydown", event => {

    if (!popup.classList.contains("is-visible")) return;

    if (event.key === "Escape") {
      event.preventDefault();
      closePopup();
      return;
    }

    if (event.key === "Tab") {

      const focusableElements = popupDialog.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (!firstElement || !lastElement) return;

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      }

      else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }

    }

  });


  bookingButton.addEventListener("click", closePopup);


  window.setTimeout(() => {

    if (!document.hidden) {
      openPopup();
    }

  }, 1200);


  document.addEventListener("visibilitychange", () => {

    if (
      !document.hidden &&
      !popup.classList.contains("is-visible")
    ) {

      let alreadyShown = false;

      try {
        alreadyShown =
          sessionStorage.getItem(sessionKey) === "true";
      } catch (error) {
        alreadyShown = false;
      }

      if (!alreadyShown && new Date() < promotionEnd) {
        openPopup();
      }

    }

  });

})();
