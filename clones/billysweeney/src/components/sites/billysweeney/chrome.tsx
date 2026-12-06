"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

import {
  MOBILE_NAV_SCROLL_DELAY,
  addBodyClass,
  closeMobileNav,
  hasBodyClass,
  hasTouchEvents,
  height,
  offsetTop,
  openMobileNav,
  removeAllThemes,
  removeBodyClass,
  scrollToSection,
} from "./behavior";
import { NAV_ITEMS, type NavItem } from "./content";
import { Icon } from "./icons";

const BRAND = "Billy Sweeney";

export function AppHeader() {
  const toggleMobileNav = () => {
    if (hasBodyClass("mobile-nav--is--visible")) closeMobileNav();
    else openMobileNav();
  };

  return (
    <header className="app-header">
      <div className="content">
        <div className="brand">
          <h3>
            {BRAND.split("").map((letter, index) => (
              <span key={index}>{letter}</span>
            ))}
          </h3>
        </div>

        <div className="actions">
          <div className="option navigation" onClick={toggleMobileNav}>
            <div className="content">
              <div className="icon">
                <div className="line">
                  <div className="content"></div>
                </div>
                <div className="line">
                  <div className="content"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

// Port of the 'load resize scroll' handler that marks the nav item for the
// section in view.
function sectionsInView(): NavItem[] {
  const get = (name: string) => document.querySelector(`.app-main .section.${name}`);
  const intro = get("intro");
  const work = get("work");
  const values = get("values");
  const background = get("background");
  const references = get("references");
  const about = get("about");
  const contact = get("contact");
  if (!intro || !work || !values || !background || !references || !about || !contact) return [];

  const viewportHeight = document.documentElement.clientHeight;
  const scrollTop = window.scrollY;
  const scrollMiddle = scrollTop + viewportHeight / 2;
  const scrollBottom = scrollTop + viewportHeight;

  const bounds = (element: Element) => {
    const top = offsetTop(element);
    return { top, bottom: top + height(element), middle: top + height(element) / 2 };
  };
  const i = bounds(intro);
  const w = bounds(work);
  const v = bounds(values);
  const b = bounds(background);
  const r = bounds(references);
  const a = bounds(about);
  const c = bounds(contact);

  const active: NavItem[] = [];
  if (i.middle > scrollTop) active.push("intro");
  else if (w.top <= scrollBottom && w.bottom >= scrollMiddle) active.push("work");
  if (v.top <= scrollMiddle && v.bottom >= scrollMiddle) active.push("values");
  if (b.top <= scrollMiddle && b.bottom >= scrollMiddle) active.push("background");
  if (r.top <= scrollMiddle && r.bottom >= scrollMiddle) active.push("references");
  if (a.top <= scrollMiddle && c.middle >= scrollBottom) active.push("about");
  if (c.middle < scrollBottom) active.push("contact");
  return active;
}

export function AppNav() {
  const [active, setActive] = useState<NavItem[]>(["intro"]);

  useEffect(() => {
    const update = () => {
      const next = sectionsInView();
      setActive((previous) => (previous.join() === next.join() ? previous : next));
    };
    const onLoad = () => update();
    if (document.readyState === "complete") requestAnimationFrame(update);
    else window.addEventListener("load", onLoad);
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update);
    return () => {
      window.removeEventListener("load", onLoad);
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", update);
    };
  }, []);

  const onItemClick = (id: NavItem) => {
    if (hasBodyClass("mobile-nav--is--visible")) {
      window.setTimeout(() => scrollToSection(id), MOBILE_NAV_SCROLL_DELAY);
      closeMobileNav();
    } else {
      scrollToSection(id);
    }
  };

  return (
    <nav className="app-nav">
      <div className="content">
        {NAV_ITEMS.map(({ id, label }) => (
          <div
            key={id}
            className={`item ${id}${active.includes(id) ? " is--active" : ""}`}
            onClick={() => onItemClick(id)}
          >
            {label}
          </div>
        ))}
      </div>
    </nav>
  );
}

type AppAsideProps = {
  sliderRef: RefObject<HTMLInputElement | null>;
  onGridToggle: () => void;
};

export function AppAside({ sliderRef, onGridToggle }: AppAsideProps) {
  const themeRef = useRef<HTMLDivElement>(null);

  // Hover opens the slider without touch events, a tap opens it with them
  // (and a tap anywhere else closes it), as bound by the source on ready.
  useEffect(() => {
    const theme = themeRef.current;
    if (!theme) return;
    const show = () => addBodyClass("theme-slider--is--visible");
    const hide = () => removeBodyClass("theme-slider--is--visible");
    if (!hasTouchEvents()) {
      theme.addEventListener("mouseenter", show);
      theme.addEventListener("mouseleave", hide);
      return () => {
        theme.removeEventListener("mouseenter", show);
        theme.removeEventListener("mouseleave", hide);
      };
    }
    const onDocumentClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element) || !event.target.closest(".option.theme")) hide();
    };
    theme.addEventListener("click", show);
    document.documentElement.addEventListener("click", onDocumentClick);
    return () => {
      theme.removeEventListener("click", show);
      document.documentElement.removeEventListener("click", onDocumentClick);
    };
  }, []);

  const onSliderInput = (value: string) => {
    removeAllThemes();
    addBodyClass(`theme--${Number(value) < 10 ? `0${value}` : value}`);
  };

  return (
    <aside className="app-aside">
      <div className="options">
        <div className="option theme" ref={themeRef}>
          <div className="icon-container">
            <Icon name="theme" size={32} />
          </div>

          <div className="slider-container">
            <div className="dots">
              {Array.from({ length: 17 }, (_, index) => (
                <div key={index} className="dot"></div>
              ))}
            </div>
            <input
              ref={sliderRef}
              className="slider"
              type="range"
              min="0"
              max="16"
              step="1"
              defaultValue="0"
              onChange={(event) => onSliderInput(event.currentTarget.value)}
            />
          </div>
        </div>

        <div className="option grid" onClick={onGridToggle}>
          <div className="content">
            <Icon name="grid" size={32} />
          </div>
        </div>
      </div>
    </aside>
  );
}

export function AppGridOverlay({ visible }: { visible: boolean }) {
  return (
    <div className={`app-grid-overlay${visible ? " is--visible" : ""}`}>
      {Array.from({ length: 12 }, (_, index) => (
        <div key={index} className="column">
          <div className="line"></div>
          <div className="line"></div>
        </div>
      ))}
    </div>
  );
}
