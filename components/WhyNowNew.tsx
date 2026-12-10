import { baseBody, baseHeadline, baseMono } from "./baseFont";

/**
 * "The infrastructure" section, set to the Base brand guidelines
 * (https://brand.base.org):
 *  - the official Square, unaltered, in Base Blue, with clear space >= its size on every side
 *  - Base type system via Base's official fallbacks (Inter Tight / Inter / Roboto Mono)
 *  - Base palette values only (grays #0A0B0D, #32353D, #5B616E; Base Blue in the Square)
 *  - copy follows Base's Messaging guide (https://brand.base.org/messaging#writing-guidelines):
 *      · concrete example over abstract concept (resale: the next owner sees the details)
 *      · active voice, short sentences, plain words, no jargon, no "and more", no superlatives
 *      · "Base" (not "the Base blockchain"); "onchain" is one word; headline in title case
 *      · no "partnership" claim; Coinbase only as Base's own descriptor ("incubated at Coinbase")
 *      · copy supplied by the client; "Base" is always capitalized (Editorial Style Guide:
 *        always refer to Base as "Base", never BASE / Base Chain / Base Network).
 *  - no Base logotype or hand-built lockup here
 */
export default function WhyNowNew() {
  return (
    <section data-nav="light" className="ev-infra">
      <div className="ev-container">
        <div className="ev-infra__copy">
          {/* Official Base Square (SVG), Base Blue. Never recolor, distort, or add effects. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="ev-infra__square"
            src="/brand/base-square-blue.svg"
            alt="Base"
            width={32}
            height={32}
          />
          <span className={`ev-infra__eyebrow ${baseMono.className}`}>
            The infrastructure
          </span>
          <h2 className={`ev-infra__title ${baseHeadline.className}`}>
            Built on{" "}
            <a
              className="ev-infra__link"
              href="https://www.base.org/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Base
            </a>
            .
          </h2>
          <p className={`ev-infra__body ${baseBody.className}`}>
            Every Identity Card has a record onchain, on Base. Sell the piece
            again and the next owner sees its details. Base, incubated at
            Coinbase, keeps that record.
          </p>
        </div>
      </div>

      <style>{`
.ev-infra {
  padding: 64px 0;
  background: #ECEEF0;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
.ev-infra__copy { max-width: 640px; }
/* The Square, 32px. The 32px below keeps clear space equal to its size. */
.ev-infra__square { display: block; width: 32px; height: 32px; margin: 0 0 32px; }
/* Base Mono label: uppercase, Medium, +3% tracking (Roboto Mono is the official fallback). */
.ev-infra__eyebrow {
  display: block;
  margin: 0 0 16px;
  font-size: 13px;
  font-weight: 500;
  line-height: 1.3;
  letter-spacing: 0.03em;
  text-transform: uppercase;
  color: #5b616e;
}
/* Base Sans headline: Medium, -2% tracking, 110% leading (Inter Tight fallback). */
.ev-infra__title {
  font-weight: 500;
  font-size: clamp(32px, 2.8vw, 44px);
  line-height: 1.1;
  letter-spacing: -0.02em;
  color: #0a0b0d;
  margin: 0 0 20px;
}
.ev-infra__link {
  color: inherit;
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 0.14em;
  text-decoration-color: rgba(10, 11, 13, 0.3);
}
.ev-infra__link:hover { text-decoration-color: currentColor; }
/* Base Sans body: Regular, 18px, 140% leading, 0% tracking (Inter fallback). */
.ev-infra__body {
  font-weight: 400;
  font-size: 18px;
  line-height: 1.4;
  letter-spacing: 0;
  color: #32353d;
  margin: 0;
  max-width: 480px;
}
@media (max-width: 720px) {
  .ev-infra { padding: 48px 0; }
  .ev-infra__square { margin-bottom: 28px; }
}
      `}</style>
    </section>
  );
}
