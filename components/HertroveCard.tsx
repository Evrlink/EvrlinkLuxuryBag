import { EB_Garamond, Jost } from "next/font/google";

const serif = EB_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-hv-serif",
  display: "swap",
});
const sans = Jost({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-hv-sans",
  display: "swap",
});

const specs: [string, string][] = [
  ["Collection", "Spring/Summer 2026"],
  ["Color", "Blue Quarry"],
  ["Size", "FR 40"],
  ["Made in", "Lebanon"],
  ["SKU", "GH-SS26-052-LD"],
];

/**
 * Example HERTROVE Identity Card, built as real HTML/CSS so the text stays
 * sharp at any size. Display only: record numbers are placeholders, the QR is
 * an illustration and "Save certificate" has no function attached.
 */
export default function HertroveCard() {
  return (
    <div className={`hv ${serif.variable} ${sans.variable}`}>
      <article className="hv-card" aria-label="Example HERTROVE Identity Card issued with Evrlink">
        <header className="hv-head">
          <h3>HERTROVE</h3>
          <p>Identity Card</p>
        </header>

        <section className="hv-product" aria-label="Product information">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/card/gown.jpg"
            width={343}
            height={479}
            alt="Georges Hobeika Draped Off-Shoulder Mermaid Gown in Blue Quarry on the runway"
          />
          <div>
            <div className="hv-field">
              <div className="hv-label">Designer</div>
              <div className="hv-val hv-designer">Georges Hobeika</div>
            </div>
            <div className="hv-field">
              <div className="hv-label">Product</div>
              <div className="hv-val">Draped Off-Shoulder Mermaid Gown</div>
            </div>
            <div className="hv-specs">
              {specs.map(([label, value]) => (
                <div key={label}>
                  <span className="hv-label">{label}</span>
                  <span className="hv-v">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="hv-record" aria-label="Authenticity record">
          <div className="hv-record-main">
            <h4>Authenticity Record</h4>
            <dl>
              <dt className="hv-label">Record No.</dt>
              <dd>HTV-0000-000000</dd>
              <dt className="hv-label">Purchase Date</dt>
              <dd>October 13, 2026</dd>
              <dt className="hv-label">Order Reference</dt>
              <dd>htv_000000000000000000000000</dd>
            </dl>
          </div>
          <div className="hv-qr">
            <svg viewBox="0 0 29 29" shapeRendering="crispEdges" role="img" aria-label="QR code (illustration)">
              <defs>
                <pattern id="hvqr" width="7" height="7" patternUnits="userSpaceOnUse" x="2" y="2">
                  <path fill="#141414" d="M0 0h1v1H0zM2 0h2v1H2zM5 0h1v2H5zM1 1h1v1H1zM3 2h1v2H3zM0 3h2v1H0zM6 3h1v1H6zM4 4h2v1H4zM1 5h1v2H1zM3 5h1v1H3zM6 5h1v1H6zM2 6h2v1H2zM5 6h1v1H5z" />
                </pattern>
              </defs>
              <rect width="29" height="29" fill="#fff" />
              <rect x="2" y="2" width="25" height="25" fill="url(#hvqr)" />
              <rect x="2" y="2" width="8" height="8" fill="#fff" />
              <rect x="2" y="2" width="7" height="7" fill="#141414" />
              <rect x="3" y="3" width="5" height="5" fill="#fff" />
              <rect x="4" y="4" width="3" height="3" fill="#141414" />
              <rect x="19" y="2" width="8" height="8" fill="#fff" />
              <rect x="20" y="2" width="7" height="7" fill="#141414" />
              <rect x="21" y="3" width="5" height="5" fill="#fff" />
              <rect x="22" y="4" width="3" height="3" fill="#141414" />
              <rect x="2" y="19" width="8" height="8" fill="#fff" />
              <rect x="2" y="20" width="7" height="7" fill="#141414" />
              <rect x="3" y="21" width="5" height="5" fill="#fff" />
              <rect x="4" y="22" width="3" height="3" fill="#141414" />
            </svg>
            <div className="hv-save" aria-hidden="true">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 2v8M4.5 6.8 8 10.3l3.5-3.5M2.5 11v2.5h11V11" />
              </svg>
              <span>Save certificate</span>
            </div>
          </div>
        </section>

        <footer className="hv-foot">
          <p>
            This record was created at purchase and cannot be altered.
            <br />
            The Evrlink Identity Card travels with the piece on resale, so you maintain value and future owners can verify its authentication and ownership history.
          </p>
          <p>
            Purchased from HERTROVE. Record secured by{" "}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="hv-badge" src="/card/hairline-badge.svg" alt="" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="hv-wordmark" src="/card/evrlink-wordmark.png" alt="Evrlink" />.
          </p>
          <p>
            Built on
            <a
              className="hv-baselogo"
              href="https://www.base.org/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Base"
            >
              {/* Official Base logotype, unaltered; clear space on each side >= the Square. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/base-logotype-blue.svg" alt="" width={1280} height={324} />
            </a>
            incubated by Coinbase
          </p>
        </footer>
      </article>

      <style>{`
.hv { container-type: inline-size; }
.hv-card {
  --u: calc(100cqw / 1024);
  box-sizing: border-box;
  width: 100%;
  display: flex;
  flex-direction: column;
  padding: calc(56 * var(--u)) calc(56 * var(--u)) calc(40 * var(--u));
  background: #fff;
  color: #141414;
  border: 1px solid #e4e1dc;
  box-shadow: 0 1px 2px rgba(20,20,20,0.04), 0 12px 24px -8px rgba(20,20,20,0.08), 0 40px 80px -24px rgba(20,20,20,0.14);
  font-family: var(--font-hv-serif), Garamond, "Times New Roman", serif;
}
.hv-card * { box-sizing: border-box; }
.hv-head { text-align: center; padding-bottom: calc(28 * var(--u)); border-bottom: 1px solid #e4e1dc; }
.hv-head h3 { margin: 0 -0.42em 0 0; font-weight: 400; font-size: calc(46 * var(--u)); line-height: 1; letter-spacing: 0.42em; }
.hv-head p { margin: calc(14 * var(--u)) 0 0; font-size: calc(26 * var(--u)); color: #4a4642; }
.hv-label {
  font-family: var(--font-hv-sans), "Helvetica Neue", sans-serif;
  font-size: max(calc(12 * var(--u)), 8.5px);
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: #6b6762;
}
.hv-product { display: grid; grid-template-columns: calc(346 * var(--u)) 1fr; gap: calc(40 * var(--u)); padding: calc(28 * var(--u)) 0; border-bottom: 1px solid #e4e1dc; }
.hv-product img { display: block; width: calc(346 * var(--u)); height: calc(483 * var(--u)); object-fit: cover; }
.hv-field { margin-bottom: calc(18 * var(--u)); }
.hv-field .hv-val { margin-top: calc(6 * var(--u)); font-size: max(calc(25 * var(--u)), 12px); }
.hv-designer { letter-spacing: 0.08em; text-transform: uppercase; }
.hv-specs { border-top: 1px solid #e4e1dc; }
.hv-specs > div { display: flex; justify-content: space-between; align-items: baseline; gap: calc(12 * var(--u)); padding: calc(17 * var(--u)) 0; border-bottom: 1px solid #e4e1dc; }
.hv-specs > div:last-child { border-bottom: 0; }
.hv-specs .hv-v { font-size: max(calc(21 * var(--u)), 11px); text-align: right; }
.hv-record { display: flex; align-items: center; gap: calc(48 * var(--u)); padding: calc(36 * var(--u)) 0 calc(32 * var(--u)); border-bottom: 1px solid #e4e1dc; }
.hv-record-main { flex: 1; min-width: 0; }
.hv-record h4 { margin: 0 0 calc(22 * var(--u)); font-weight: 400; font-size: max(calc(19 * var(--u)), 10px); letter-spacing: 0.2em; text-transform: uppercase; }
.hv-record dl { margin: 0; display: grid; grid-template-columns: calc(200 * var(--u)) 1fr; row-gap: calc(16 * var(--u)); align-items: baseline; font-family: var(--font-hv-sans), "Helvetica Neue", sans-serif; }
.hv-record dd { margin: 0; font-size: max(calc(17 * var(--u)), 9.5px); overflow-wrap: anywhere; }
.hv-qr { padding-left: calc(48 * var(--u)); border-left: 1px solid #e4e1dc; text-align: center; }
.hv-qr svg { display: block; width: calc(180 * var(--u)); height: calc(180 * var(--u)); padding: calc(10 * var(--u)); border: 1px solid #e4e1dc; background: #fff; }
.hv-save { display: flex; align-items: center; justify-content: center; gap: calc(8 * var(--u)); margin-top: calc(14 * var(--u)); font-family: var(--font-hv-sans), "Helvetica Neue", sans-serif; font-size: max(calc(14 * var(--u)), 8.5px); letter-spacing: 0.06em; color: #4a4642; }
.hv-save svg { width: calc(16 * var(--u)); height: calc(16 * var(--u)); padding: 0; border: 0; }
.hv-save span { padding-bottom: calc(2 * var(--u)); border-bottom: 1px solid #e4e1dc; }
.hv-foot { padding-top: calc(26 * var(--u)); }
.hv-foot p { margin: 0; font-size: max(calc(19 * var(--u)), 10px); line-height: 1.5; color: #4a4642; }
.hv-foot p + p { margin-top: calc(20 * var(--u)); }
.hv-foot img { display: inline-block; width: auto; }
.hv-badge { height: 1.15em; vertical-align: -0.22em; margin-left: 4px; }
.hv-wordmark { height: max(calc(13 * var(--u)), 8px); vertical-align: baseline; margin-left: 8px; }
/* Official Base logotype lockup (https://brand.base.org/core-identifiers). Scaled so the "b"
   ascender matches the surrounding text's ascender height (0.8em). Never resize its parts,
   recolor, or retype it. The Square is ~0.72 of the lockup height (~0.58em), so 0.6em side
   margins give clear space >= the Square on both sides. */
.hv-baselogo { display: inline-block; height: 0.8em; margin: 0 0.6em; vertical-align: -0.06em; line-height: 0; }
.hv-baselogo img { display: block; height: 100%; width: auto; }
.hv-base { width: max(calc(14 * var(--u)), 8px) !important; height: max(calc(14 * var(--u)), 8px); vertical-align: -0.06em; margin: 0 7px; }

/* Narrow containers: scale up and stack so text stays readable. */
@container (max-width: 479px) {
  .hv-card { --u: calc(100cqw / 600); }
  .hv-product { grid-template-columns: 1fr; gap: calc(24 * var(--u)); }
  .hv-product img { width: 100%; height: auto; aspect-ratio: 346 / 483; }
  .hv-record { flex-direction: column; align-items: flex-start; gap: calc(24 * var(--u)); }
  .hv-record dl { grid-template-columns: calc(150 * var(--u)) 1fr; }
  .hv-qr { padding-left: 0; border-left: 0; text-align: left; }
  .hv-save { justify-content: flex-start; }
}
`}</style>
    </div>
  );
}
