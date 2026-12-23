document.documentElement.classList.add("js-ready");

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".primary-navigation");
const navigationLinks = document.querySelectorAll(".nav-link");
const lampToggle = document.querySelector(".lamp-toggle");
const readingNook = document.querySelector(".reading-nook");
const cinematicIntro = document.querySelector(".cinematic-intro");
const introEnter = document.querySelector(".intro-enter");
const introSkip = document.querySelector(".intro-skip");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

let introIsOpen = false;
let introCloseTimer;

function setPageInert(isInert) {
  [
    document.querySelector(".skip-link"),
    document.querySelector(".site-header"),
    document.querySelector("main"),
    document.querySelector(".site-footer")
  ]
    .filter(Boolean)
    .forEach((element) => {
      if ("inert" in element) {
        element.inert = isInert;
      } else if (isInert) {
        element.setAttribute("aria-hidden", "true");
      } else {
        element.removeAttribute("aria-hidden");
      }
    });
}

function closeCinematicIntro() {
  if (!introIsOpen || !cinematicIntro) return;

  introIsOpen = false;
  window.clearTimeout(introCloseTimer);
  cinematicIntro.classList.add("is-closing");

  window.setTimeout(() => {
    cinematicIntro.hidden = true;
    cinematicIntro.classList.remove("is-running", "is-closing");
    document.body.classList.remove("intro-active");
    setPageInert(false);

    const heroTitle = document.getElementById("hero-title");
    if (heroTitle) heroTitle.focus();
  }, 460);
}

function handleIntroKeydown(event) {
  if (!introIsOpen) return;

  if (event.key === "Escape") {
    event.preventDefault();
    closeCinematicIntro();
    return;
  }

  if (event.key !== "Tab") return;

  const introControls = [introEnter, introSkip].filter(Boolean);
  const firstControl = introControls[0];
  const lastControl = introControls[introControls.length - 1];

  if (event.shiftKey && document.activeElement === firstControl) {
    event.preventDefault();
    lastControl.focus();
  } else if (!event.shiftKey && document.activeElement === lastControl) {
    event.preventDefault();
    firstControl.focus();
  }
}

if (cinematicIntro && introEnter && introSkip && !prefersReducedMotion.matches) {
  cinematicIntro.hidden = false;
  introIsOpen = true;
  document.body.classList.add("intro-active");
  setPageInert(true);
  window.requestAnimationFrame(() => {
    cinematicIntro.classList.add("is-running");
    introEnter.focus();
  });
  introCloseTimer = window.setTimeout(closeCinematicIntro, 3200);

  introEnter.addEventListener("click", closeCinematicIntro);
  introSkip.addEventListener("click", closeCinematicIntro);
  document.addEventListener("keydown", handleIntroKeydown);

  const handleMotionPreferenceChange = (event) => {
    if (event.matches) closeCinematicIntro();
  };
  if (prefersReducedMotion.addEventListener) {
    prefersReducedMotion.addEventListener("change", handleMotionPreferenceChange);
  } else if (prefersReducedMotion.addListener) {
    prefersReducedMotion.addListener(handleMotionPreferenceChange);
  }
}

function closeNavigation() {
  if (!menuToggle || !navigation) return;
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
  navigation.classList.remove("is-open");
}

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
    navigation.classList.toggle("is-open", !isOpen);
  });

  navigationLinks.forEach((link) => {
    link.addEventListener("click", closeNavigation);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeNavigation();
  });
}

if (lampToggle && readingNook) {
  lampToggle.addEventListener("click", () => {
    const isOn = lampToggle.getAttribute("aria-pressed") === "true";
    lampToggle.setAttribute("aria-pressed", String(!isOn));
    readingNook.classList.toggle("lamp-on", !isOn);
    lampToggle.querySelector(".lamp-toggle-label").textContent = isOn
      ? "Turn on the reading lamp"
      : "Turn off the reading lamp";
  });
}

document.querySelectorAll(".details-toggle").forEach((button) => {
  const details = document.getElementById(button.getAttribute("aria-controls"));
  if (!details) return;

  button.addEventListener("click", () => {
    const isExpanded = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!isExpanded));
    details.hidden = isExpanded;
    button.firstChild.textContent = isExpanded ? "More notes " : "Fewer notes ";
  });
});

const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window && !prefersReducedMotion.matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

const sectionLinks = new Map(
  Array.from(navigationLinks, (link) => [link.getAttribute("href").slice(1), link])
);
const trackedSections = Array.from(sectionLinks.keys())
  .map((id) => document.getElementById(id))
  .filter(Boolean);

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navigationLinks.forEach((link) => {
        link.classList.toggle("is-active", link === sectionLinks.get(entry.target.id));
      });
    });
  }, { rootMargin: "-30% 0px -60% 0px" });

  trackedSections.forEach((section) => sectionObserver.observe(section));
}

const readingProgress = document.querySelector(".reading-progress");
let progressUpdatePending = false;

function updateReadingProgress() {
  if (!readingProgress || progressUpdatePending) return;

  progressUpdatePending = true;
  window.requestAnimationFrame(() => {
    const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollableHeight > 0
      ? Math.min(100, Math.max(0, (window.scrollY / scrollableHeight) * 100))
      : 0;
    readingProgress.style.setProperty("--reading-progress", `${progress}%`);
    progressUpdatePending = false;
  });
}

if (readingProgress) {
  window.addEventListener("scroll", updateReadingProgress, { passive: true });
  window.addEventListener("resize", updateReadingProgress);
  updateReadingProgress();
}

if (readingNook && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  let spotlightFrame = 0;
  let pointerX = 0;
  let pointerY = 0;

  readingNook.addEventListener("pointermove", (event) => {
    pointerX = event.clientX;
    pointerY = event.clientY;
    if (spotlightFrame) return;

    spotlightFrame = window.requestAnimationFrame(() => {
      const bounds = readingNook.getBoundingClientRect();
      const x = ((pointerX - bounds.left) / bounds.width) * 100;
      const y = ((pointerY - bounds.top) / bounds.height) * 100;
      readingNook.style.setProperty("--spot-x", `${x}%`);
      readingNook.style.setProperty("--spot-y", `${y}%`);
      readingNook.classList.add("spotlight-active");
      spotlightFrame = 0;
    });
  });

  readingNook.addEventListener("pointerleave", () => {
    readingNook.classList.remove("spotlight-active");
  });
}
