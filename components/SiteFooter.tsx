"use client";

export default function SiteFooter() {
  const link = {
    textDecoration: "none",
    transition: "color 0.2s",
  } as const;

  return (
    <footer
      id="company"
      className="ev-footer"
      style={{
        background: "#2a2a2a",
        color: "#FAF9F6",
        borderTop: "1px solid rgba(239,233,222,0.08)",
      }}
    >
      <div className="ev-footer__inner">
        <div className="ev-footer__left">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo/nav-logo-dark.svg"
            alt="Evrlink"
            className="ev-footer__logo"
          />
        </div>
        <div className="ev-footer__right">
          <div className="ev-footer__links ev-footer__row">
            <a href="#problem" style={link}>
              The Problem
            </a>
            <a href="#benefits" style={link}>
              Solution
            </a>
            <a href="#contact" style={link}>
              Contact
            </a>
          </div>
          <span className="ev-footer__copy">© 2026 Evrlink</span>
        </div>
      </div>

      <style>{`
        /* Mirrors the navbar: same 32px edge insets, same logo size, and the
           text lines up with the "E" mark (150/249 of the logo height). */
        .ev-footer {
          --ft-gutter: 32px;
          --ft-logo: 56px;
          padding: 32px 0;
        }
        .ev-footer__inner {
          width: 100%;
          padding: 0 var(--ft-gutter);
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 24px;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: #FAF9F6;
        }
        .ev-footer__left {
          display: flex;
          align-items: flex-start;
          gap: 24px;
        }
        .ev-footer__logo {
          height: var(--ft-logo);
          width: auto;
          display: block;
        }
        /* Right column mirrors the logo's two tiers: links line up with the
           "E" mark, the copyright lines up with the "Evrlink" wordmark. */
        .ev-footer__right {
          height: var(--ft-logo);
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          justify-content: space-between;
        }
        .ev-footer__row {
          display: flex;
          align-items: center;
          height: calc(var(--ft-logo) * 0.6024);
        }
        .ev-footer__copy {
          display: flex;
          align-items: center;
          height: calc(var(--ft-logo) * 0.2048);
          white-space: nowrap;
          color: rgba(250,249,246,.72);
        }
        .ev-footer__links { gap: 40px; }
        @media (max-width: 720px) {
          .ev-footer { --ft-gutter: 24px; --ft-logo: 48px; padding: 24px 0; }
          .ev-footer__inner { flex-wrap: wrap; }
          .ev-footer__links { gap: 24px; }
        }
      `}</style>
    </footer>
  );
}
