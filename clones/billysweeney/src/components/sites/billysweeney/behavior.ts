// Behaviour ported from billysweeney.com/scripts/script.js (jQuery 3.7.1 +
// jQuery Easing 1.4.1). Timings, easing and class names match the source.
// Classes on <body> are toggled directly, as the source does, because every
// stylesheet rule hangs off them.

export const SCROLL_DURATION = 750;
export const MOBILE_NAV_SCROLL_DELAY = 300;

const body = () => document.body;

export function hasBodyClass(name: string) {
  return body().classList.contains(name);
}

export function addBodyClass(name: string) {
  body().classList.add(name);
}

export function removeBodyClass(name: string) {
  body().classList.remove(name);
}

// jQuery Easing 1.4.1 easeOutCubic
const easeOutCubic = (x: number) => 1 - Math.pow(1 - x, 3);

// $('html, body').animate({ scrollTop }, 750, 'easeOutCubic') queues on the
// fx queue: a call made while an animation runs starts when it finishes, from
// wherever the page is then, toward the target computed at call time.
const scrollQueue: number[] = [];
let scrollRunning = false;

function runNextScroll() {
  const target = scrollQueue.shift();
  if (target === undefined) {
    scrollRunning = false;
    return;
  }
  scrollRunning = true;
  const start = window.scrollY;
  const startTime = performance.now();
  const step = (now: number) => {
    const progress = Math.min(1, (now - startTime) / SCROLL_DURATION);
    window.scrollTo(0, start + (target - start) * easeOutCubic(progress));
    if (progress < 1) requestAnimationFrame(step);
    else runNextScroll();
  };
  requestAnimationFrame(step);
}

export function animateScrollTo(target: number) {
  scrollQueue.push(target);
  if (!scrollRunning) runNextScroll();
}

// jQuery .offset().top
export function offsetTop(element: Element) {
  return element.getBoundingClientRect().top + window.scrollY;
}

// jQuery .height() (sections carry no vertical padding or border)
export function height(element: Element) {
  return element.getBoundingClientRect().height;
}

function section(name: string) {
  return document.querySelector(`.app-main .section.${name}`);
}

export function scrollToSection(name: string) {
  if (name === "intro") {
    animateScrollTo(0);
    return;
  }
  if (name === "contact") {
    scrollToContact();
    return;
  }
  const element = section(name);
  if (element) animateScrollTo(offsetTop(element));
}

function scrollToContact() {
  const doc = document.documentElement;
  const pageHeight = Math.max(
    document.body.scrollHeight,
    doc.scrollHeight,
    document.body.offsetHeight,
    doc.offsetHeight,
    doc.clientHeight,
  );
  const viewportHeight = doc.clientHeight;
  const contact = section("contact");
  if (!contact) return;
  if (height(contact) > viewportHeight) animateScrollTo(offsetTop(contact));
  else animateScrollTo(pageHeight - viewportHeight);
}

export function openMobileNav() {
  addBodyClass("mobile-nav--is--transitioning");
  window.setTimeout(() => addBodyClass("mobile-nav--is--visible"), 1);
}

export function closeMobileNav() {
  removeBodyClass("mobile-nav--is--visible");
  window.setTimeout(() => removeBodyClass("mobile-nav--is--transitioning"), 500);
}

// Themes run from theme--00 (black) to theme--16 (white).
export type ThemeSetter = (value: number) => void;

export function themeClass(value: number) {
  return `theme--${String(value).padStart(2, "0")}`;
}

export function removeAllThemes() {
  const themes = Array.from(body().classList).filter((name) => /^theme--\S+/.test(name));
  body().classList.remove(...themes);
}

export function currentTheme(): number | null {
  for (let value = 0; value <= 16; value += 1) {
    if (hasBodyClass(themeClass(value))) return value;
  }
  return null;
}

export function applyTheme(value: number, setSlider?: ThemeSetter) {
  removeAllThemes();
  addBodyClass(themeClass(value));
  setSlider?.(value);
}

// 'w' / 'b': toggle between black and white
export function toggleBlackWhite(setSlider: ThemeSetter) {
  if (hasBodyClass("theme--00")) applyTheme(16, setSlider);
  else applyTheme(0, setSlider);
}

// 's': step down through every theme, wrapping from 00 back to 16
export function stepThemeSpectrum(setSlider: ThemeSetter) {
  const theme = currentTheme();
  if (theme === null) return;
  applyTheme(theme === 0 ? 16 : theme - 1, setSlider);
}

// Modernizr 3.6.0 "touchevents" test
export function hasTouchEvents() {
  return "ontouchstart" in window || "DocumentTouch" in window;
}
