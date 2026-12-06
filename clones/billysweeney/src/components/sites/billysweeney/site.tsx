"use client";

import { useEffect, useRef, useState } from "react";

import { closeMobileNav, hasBodyClass, stepThemeSpectrum, toggleBlackWhite } from "./behavior";
import { AppAside, AppGridOverlay, AppHeader, AppNav } from "./chrome";
import {
  AboutSection,
  BackgroundSection,
  ContactSection,
  CoverSection,
  IntroSection,
  ReferencesSection,
  ValuesSection,
  WorkSection,
} from "./sections";

// The <body> starts with "cover--is--visible is--loading theme--16" (see the
// root layout); this component runs the rest of the source's ready script.
export function BillySweeneySite() {
  const [gridVisible, setGridVisible] = useState(false);
  const sliderRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const setSlider = (value: number) => {
      if (sliderRef.current) sliderRef.current.value = String(value);
    };

    // Modernizr's html class, the scroll reset, the dark-mode theme and the
    // cover timers run earlier, from BOOT_SCRIPT in the root layout.

    // Let :active styles work on touch devices
    const noop = () => {};
    document.body.addEventListener("touchstart", noop, { passive: true });

    // Close the mobile nav on resize to avoid visibility bugs
    const onResize = () => {
      if (hasBodyClass("mobile-nav--is--visible")) closeMobileNav();
    };
    window.addEventListener("resize", onResize);

    // Keyboard shortcuts: g or ; grid, b or w black/white, s sunlight spectrum
    const onKeyDown = (event: KeyboardEvent) => {
      switch (event.keyCode) {
        case 71:
        case 186:
          setGridVisible((visible) => !visible);
          break;
        case 87:
        case 66:
          toggleBlackWhite(setSlider);
          break;
        case 83:
          stepThemeSpectrum(setSlider);
          break;
      }
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.removeEventListener("touchstart", noop);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <>
      <AppHeader />
      <AppNav />

      <main className="app-main">
        <CoverSection />
        <IntroSection />
        <WorkSection />
        <ValuesSection />
        <BackgroundSection />
        <ReferencesSection />
        <AboutSection />
        <ContactSection />
      </main>

      <AppAside sliderRef={sliderRef} onGridToggle={() => setGridVisible((visible) => !visible)} />
      <AppGridOverlay visible={gridVisible} />
    </>
  );
}
