"use client";

import { useEffect, useState } from "react";

export default function NavbarNew() {
  // The page opens on the light hero, so start in the light style to avoid a
  // flash of white text on the light background before the scroll check runs.
  const [onLight, setOnLight] = useState(true);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const nav = document.querySelector(".ev-nav");
    const sections = document.querySelectorAll("[data-nav='light']");
    if (!nav) return;

    let frame = 0;
    const update = () => {
      setCompact(window.scrollY > 24);

      // Probe the bottom edge of the compact bar so the light/dark switch
      // does not depend on whether the bar is currently expanded.
      const probe = Math.min(nav.getBoundingClientRect().bottom, 88) - 1;
      let light = false;
      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= probe && rect.bottom > probe) light = true;
      });
      setOnLight(light);
    };

    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", schedule);
    };
  }, []);

  const className = [
    "ev-nav",
    compact ? "ev-nav--compact" : "",
    onLight ? "ev-nav--light" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <nav className={className}>
      <div className="ev-nav__inner">
        <a href="/" className="ev-nav__logo" aria-label="Evrlink home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo/nav-logo-dark.svg"
            alt="Evrlink"
            className="ev-nav__mark ev-nav__mark--dark"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo/nav-logo-light.svg"
            alt=""
            className="ev-nav__mark ev-nav__mark--light"
            aria-hidden="true"
          />
        </a>
        <div className="ev-nav__right">
          <a href="https://dashboard.evrlink.com/dashboard/" className="ev-nav__login">
            Store login
          </a>
          <a href="#contact" className="ev-nav__demo">
            Get a demo
          </a>
        </div>
      </div>

      <style>{`
        /* Expanded (top of page): the bar melts into the hero. The logo's "E"
           mark and the right-hand items start on the same top line, and the
           Get a demo button is exactly as tall as the "E" mark. */
        .ev-nav {
          --nav-gutter: 32px;
          --nav-pt: 20px;
          --nav-pb: 20px;
          --nav-logo: 56px;
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 50;
          height: var(--ev-nav-h);
          box-sizing: border-box;
          background: transparent;
          --nav-line: transparent;
          box-shadow: inset 0 -1px 0 var(--nav-line);
          -webkit-backdrop-filter: blur(0px);
          backdrop-filter: blur(0px);
          color: #FAF9F6;
          transition:
            height .35s cubic-bezier(.2,.7,.2,1),
            background .3s, box-shadow .3s, color .3s,
            backdrop-filter .3s, -webkit-backdrop-filter .3s;
        }
        /* Compact (scrolled): a slim glass bar. */
        .ev-nav--compact {
          --nav-pt: 14px;
          --nav-pb: 14px;
          --nav-logo: 52px;
          height: 80px;
          background: rgba(42,42,42,.72);
          --nav-line: rgba(250,249,246,.09);
          -webkit-backdrop-filter: blur(16px);
          backdrop-filter: blur(16px);
        }
        /* At the top of the page the bar stays transparent so it melts into
           the light hero; only the scrolled bar gets the glass fill. */
        .ev-nav--light:not(.ev-nav--compact) {
          background: transparent;
          --nav-line: transparent;
        }
        .ev-nav--light {
          background: rgba(236,238,240,.86);
          --nav-line: rgba(20,20,20,.12);
          color: #141414;
        }
        .ev-nav__inner {
          width: 100%;
          height: 100%;
          padding-left: var(--nav-gutter);
          padding-right: var(--nav-gutter);
          padding-top: var(--nav-pt);
          padding-bottom: var(--nav-pb);
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 32px;
          transition: padding .35s cubic-bezier(.2,.7,.2,1);
        }
        /* Scrolled: a slim bar, so everything is simply centered. */
        .ev-nav--compact .ev-nav__inner { align-items: center; }
        .ev-nav__logo {
          display: inline-flex;
          align-items: center;
          color: #FAF9F6;
          text-decoration: none;
        }
        .ev-nav__mark {
          height: var(--nav-logo);
          width: auto;
          display: block;
          transition: height .35s cubic-bezier(.2,.7,.2,1);
        }
        .ev-nav__mark--light { display: none; }
        .ev-nav--light .ev-nav__mark--dark { display: none; }
        .ev-nav--light .ev-nav__mark--light { display: block; }
        .ev-nav__login {
          color: #FAF9F6;
          text-decoration: none;
          letter-spacing: 0.02em;
          transition: color .3s;
        }
        .ev-nav__login:hover { color: rgba(250,249,246,.65); }
        .ev-nav--light .ev-nav__logo,
        .ev-nav--light .ev-nav__login { color: #2A2A2A; }
        .ev-nav--light .ev-nav__login:hover { color: rgba(20,20,20,.55); }
        /* The "E" mark is 150/249 of the logo height. The right-hand group is
           exactly that tall and starts on the same top line, so the button's
           top and bottom line up with the mark. */
        .ev-nav__right {
          display: flex;
          align-items: center;
          gap: 32px;
          font-size: 14px;
          white-space: nowrap;
          height: calc(var(--nav-logo) * 0.6024);
        }
        .ev-nav--compact .ev-nav__right { height: auto; }
        .ev-nav__demo {
          display: inline-flex;
          align-items: center;
          height: 100%;
          background: #FAF9F6;
          color: #141414;
          border-radius: 999px;
          font-size: 14px;
          padding: 0 22px;
          text-decoration: none;
          transition: background-color .45s ease, color .45s ease;
        }
        .ev-nav__demo:hover { background: #E9E3D7; color: #000; }
        /* On light backgrounds the button turns dark so it stays visible. */
        .ev-nav--light .ev-nav__demo { background: #2A2A2A; color: #FAF9F6; }
        .ev-nav--light .ev-nav__demo:hover { background: #C9AD79; color: #141414; }
        .ev-nav--compact .ev-nav__demo { height: auto; padding: 10px 20px; }
        @media (max-width: 720px) {
          .ev-nav { --nav-gutter: 24px; --nav-pt: 16px; --nav-pb: 16px; --nav-logo: 48px; }
          .ev-nav--compact { --nav-pt: 12px; --nav-pb: 12px; --nav-logo: 40px; height: 64px; }
          .ev-nav__demo { height: auto; min-height: 36px; padding: 0 18px; }
          .ev-nav--compact .ev-nav__demo { min-height: 0; padding: 8px 16px; }
        }
        @media (max-width: 480px) {
          .ev-nav__login { display: none; }
        }
        @media (prefers-reduced-motion: reduce) {
          .ev-nav, .ev-nav__inner, .ev-nav__mark { transition: none; }
        }
      `}</style>
    </nav>
  );
}
