"use client";

import { Fragment, useEffect, useRef, useState } from "react";

import {
  ACCOLADES,
  BACKGROUND_DESCRIPTION,
  BACKGROUND_ITEMS,
  BIOGRAPHY_LINKS,
  CONTACT,
  INTRO_OPTIONS,
  PRESS,
  REFERENCES,
  VALUES,
  VALUES_DESCRIPTION,
  type IntroAudience,
  type Recognition,
} from "./content";
import { Icon, Numerals } from "./icons";

export function CoverSection() {
  return (
    <section className="section cover">
      <div className="content">
        <h1>
          Billy Sweeney
          <br />
          —Designer
        </h1>
      </div>
    </section>
  );
}

function IntroText({ id }: { id: IntroAudience }) {
  switch (id) {
    case "anyone":
      return (
        <>
          Hello there, I’m a <br />
          designer who cares <br />
          about making <br />
          beautiful things that <br />
          help people.
        </>
      );
    case "recruiters":
      return (
        <>
          I’m a product designer with 15 years of experience across brand and product, at companies
          large and small. I’m not actively looking for a new role.
        </>
      );
    case "design-directors":
      return (
        <>
          I take pride in my craft, and love mentoring earlier career designers. I develop cross
          functional partnerships, and thrive in complex, ambiguous environments.
        </>
      );
    case "product-designers":
      return (
        <>
          I’m a systems thinker with a high bar for quality. From process to pixels, I’ll
          collaborate with you, learn from you, and help make something we’re proud of.
        </>
      );
    case "product-managers":
      return (
        <>
          I bring end-to-end product acumen, from vision and strategy to discovery and delivery.
          I’ll partner closely with you to generate the highest impact possible.
        </>
      );
    // Each text run is one string so the text nodes, and with them Chrome's
    // subpixel glyph positions, match the source markup.
    case "engineers":
      return (
        <>
          {"I’m {highly_technical} and while (I’m ≠ engineer) I know my way /around & can speak “fluently” with you; I built "}
          <span>
            {/* A full reload, as on the source, so the cover plays again. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            (<a href="/">this.site</a>)
          </span>
          {" from scratch + "}
          <span>
            (<a href="https://ratio.haus/" target="_blank">this.one</a>)
          </span>
          {" && "}
          <span>
            (<a href="https://gibberishfactory.com/" target="_blank">this.too</a>)
          </span>
          .
        </>
      );
  }
}

export function IntroSection() {
  const [active, setActive] = useState<IntroAudience>("anyone");
  const [scrolled, setScrolled] = useState(false);

  return (
    <section className="section intro">
      <div className="content">
        <div className={`gradient-mask left${scrolled ? " is--visible" : ""}`}></div>
        <div className="gradient-mask right is--visible"></div>
        <div className="options" onScroll={(event) => setScrolled(event.currentTarget.scrollLeft > 0)}>
          {INTRO_OPTIONS.map(({ id, label }) => (
            <div
              key={id}
              className={`option ${id}${active === id ? " is--active" : ""}`}
              onClick={() => setActive(id)}
            >
              {label}
            </div>
          ))}
        </div>

        <div className="texts">
          {INTRO_OPTIONS.map(({ id }) => (
            <h1 key={id} className={`text ${id}${active === id ? " is--visible" : ""}`}>
              <IntroText id={id} />
            </h1>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WorkSection() {
  return (
    <section className="section work">
      <div className="content">
        <div className="hero-image">
          <figure>
            <div className="image"></div>
            <div className="image-overlay-01"></div>
            <div className="image-overlay-02"></div>
          </figure>
        </div>
      </div>
    </section>
  );
}

export function ValuesSection() {
  return (
    <section className="section values">
      <div className="content">
        <div className="title">
          {VALUES.map((value) => (
            <h1 key={value}>{value}</h1>
          ))}
        </div>
        <div className="description">
          <p>{VALUES_DESCRIPTION}</p>
        </div>
      </div>
    </section>
  );
}

export function BackgroundSection() {
  return (
    <section className="section background">
      <div className="content">
        <div className="description">
          <p>{BACKGROUND_DESCRIPTION}</p>
        </div>

        {BACKGROUND_ITEMS.map((item) => (
          <div key={item.company} className="item">
            <div className="logo">
              <div className="content">
                <Icon name={item.icon} size={64} />
              </div>
            </div>
            <h2 className="company">{item.company}</h2>
            <h1 className="role">{item.role}</h1>
            <p className="metadata">
              <span className="time">
                <Numerals text={item.time} />
              </span>{" "}
              <span className="location">{item.location}</span>
            </p>
            <p className="description">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function ReferencesSection() {
  return (
    <section className="section references">
      <div className="content">
        {REFERENCES.map((reference) => (
          <div key={reference.person} className="item">
            <h2 className="quote">
              <span className="opening-quote-mark">“</span>
              {reference.quote}
            </h2>
            <p>
              <span className="person">
                <a href={reference.url} target="_blank">
                  {reference.person}
                </a>
              </span>{" "}
              <span className="role">{reference.role}</span>
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function RecognitionList({ items }: { items: Recognition[] }) {
  return items.map((item, index) => (
    <p key={index}>
      <span className="title">
        {item.title}
        <br />
      </span>{" "}
      {item.lines.map((line) => (
        <Fragment key={line}>
          <span className="description">
            <Numerals text={line} />
            <br />
          </span>{" "}
        </Fragment>
      ))}
      <span className="description">
        <a href={item.url} target="_blank">
          {item.linkLabel}
        </a>
      </span>
    </p>
  ));
}

export function AboutSection() {
  const yearRef = useRef<HTMLSpanElement>(null);

  // The source sets the copyright year to the visitor's current year.
  useEffect(() => {
    if (yearRef.current) yearRef.current.textContent = String(new Date().getFullYear());
  }, []);

  const link = (href: string, label: string) => (
    <a href={href} target="_blank">
      {label}
    </a>
  );

  return (
    <section className="section about">
      <div className="content">
        <div className="biography">
          <p>
            {"With 15 years of experience across brand and product design, at companies large and small, I’ve developed a skillset with breadth and depth. I’m currently working on design systems products at "}
            {link(BIOGRAPHY_LINKS.figma, "Figma")}
            {", was previously the Director of Design at "}
            {link(BIOGRAPHY_LINKS.cocoon, "Cocoon")}
            {", a Staff Product Designer at "}
            {link(BIOGRAPHY_LINKS.dropbox, "Dropbox")}
            {", a Product Designer at "}
            {link(BIOGRAPHY_LINKS.facebook, "Facebook")}
            {", the Head of Design at "}
            {link(BIOGRAPHY_LINKS.thread, "Thread")}
            {", a Design Lead at "}
            {link(BIOGRAPHY_LINKS.squarespace, "Squarespace")}
            {", a freelance designer and director commissioned by a variety of clients, and a close collaborator to many incredible people across multiple disciplines. I’m a classically trained designer, who holds a Bachelor of Science in Graphic Design. I live in Seattle with my wife and son, spending time outside as often\u00a0as\u00a0possible."}
          </p>
        </div>

        <div className="awards">
          <h2>Accolades</h2>
          <RecognitionList items={ACCOLADES} />
        </div>

        <div className="press">
          <h2>Press</h2>
          <RecognitionList items={PRESS} />
        </div>

        <div className="colophon">
          <h2>Colophon</h2>
          <p>
            <span className="description">
              {/* A full reload, as on the source, so the cover plays again. */}
              {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
              Design and code by <a href="/">Billy Sweeney</a>
              <br />
            </span>{" "}
            <span className="description">
              {"Typeset in "}
              <a href="https://displaay.net/typeface/roobert-collection/roobert/" target="_blank">
                Roobert Medium
              </a>
              {" by "}
              <a href="https://displaay.net/" target="_blank">
                Displaay Type Foundry
              </a>
              <br />
              <br />
            </span>{" "}
            <span className="copyright">
              © <span className="year" ref={yearRef}>2023</span>
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}

export function ContactSection() {
  return (
    <section className="section contact">
      <div className="content">
        <div className="text">
          <div className="content">
            <div className="look">
              <div className="radius"></div>
              <div className="dot"></div>
            </div>

            <div className="status">
              <h3>{CONTACT.status}</h3>
            </div>

            <div className="interest">
              <h2>{CONTACT.interest}</h2>
            </div>
          </div>

          <div className="actions">
            <div className="item">
              <a href={CONTACT.emailHref}>{CONTACT.email}</a>
            </div>
            <div className="item">
              <a href={CONTACT.linkedin} target="_blank">
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        <div className="image">
          <figure>
            {/* Plain <img>, as on the source: next/image would add wrappers and lazy loading. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={CONTACT.photo} alt={CONTACT.photoAlt} />
            <div className="image-overlay-01"></div>
            <div className="image-overlay-02"></div>
          </figure>
        </div>
      </div>
    </section>
  );
}
