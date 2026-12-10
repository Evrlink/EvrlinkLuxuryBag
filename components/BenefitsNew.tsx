import HertroveCard from "./HertroveCard";

export default function BenefitsNew() {
  const benefits = [
    {
      num: "01",
      title: "STAY WITH YOUR CUSTOMER",
      body: "Product details travel with every piece. The craftsmanship, provenance and heritage that make it distinctive stay connected beyond the sale. Your story deserves to live on.",
    },
    {
      num: "02",
      title: "CONTINUE CONNECTION AFTER SALE",
      body: "Give customers an authentic brand issued card they can revisit, deploy and utilize. Customers have a reference that connects and extends value beyond sale.",
    },
    {
      num: "03",
      title: "AN OFFICIAL RECORD FOR EVERY PIECE",
      body: "Give every sale the kind of record the great houses provide. You choose the card references: materials, origin, collection, craftsmanship. Important details continue unfolding.",
    },
    {
      num: "04",
      title: "FOUND BY AI SEARCH",
      body: "Cards are structured so AI assistants and search engines can read your product details. When someone asks about your piece, the details come from you.",
    },
  ];

  return (
    <section
      id="benefits"
      data-nav="light"
      style={{ padding: "88px 0 32px", background: "#ffffff" }}
    >
      <div
        className="ev-container"
        style={{ display: "flex", flexDirection: "column", alignItems: "stretch" }}
      >
        <div className="evr-solution__inner">
          <div>
            <p className="evr-eyebrow">The Solution</p>
            <h2 id="evr-solution-title">
              An Identity Card, issued by your brand at the moment of sale.
            </h2>
            <div className="evr-solution__body">
              <p>
                Evrlink creates the card at checkout, when product details are
                most accurate. You decide what it includes. Your customer
                receives it by email at purchase and saves it to their phone.
              </p>
              <p>Your brand stays present in every detail.</p>
            </div>
          </div>

          <figure className="evr-card-stage">
            <HertroveCard />
          </figure>
        </div>

        {/* Benefits grid */}
        <div
          className="ev-benefits-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            borderTop: "1px solid rgba(14,20,24,0.08)",
          }}
        >
          {benefits.map((b, i) => (
            <div
              key={b.num}
              className="evr-outcome"
              style={{
                borderRight:
                  i % 2 === 0 ? "1px solid rgba(14,20,24,0.08)" : "none",
                borderBottom:
                  i < 2 ? "1px solid rgba(14,20,24,0.08)" : "none",
              }}
            >
              <h3>{b.title}</h3>
              <p>{b.body}</p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .evr-solution__inner {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 560px);
          column-gap: 88px;
          align-items: center;
          margin-bottom: 88px;
        }
        .evr-eyebrow {
          margin: 0 0 28px;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.24em;
          text-transform: uppercase;
          color: #6e6e6e;
        }
        .evr-solution__inner h2 {
          margin: 0 0 30px;
          font-weight: 400;
          color: #141414;
          font-size: clamp(30px, 3.2vw, 48px);
          line-height: 1.14;
          letter-spacing: -0.02em;
          text-wrap: balance;
        }
        .evr-solution__body {
          max-width: 440px;
          font-size: 18px;
          line-height: 1.7;
          color: #4d4d4d;
        }
        .evr-solution__body p {
          margin: 0;
        }
        .evr-solution__body p + p {
          margin-top: 1.15em;
        }
        .evr-outcome {
          padding: 48px 48px 52px;
        }
        .evr-outcome h3 {
          margin: 0 0 16px;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #6e6e6e;
        }
        .evr-outcome p {
          margin: 0;
          max-width: 42ch;
          font-size: 16px;
          font-weight: 400;
          line-height: 1.7;
          color: #4d4d4d;
        }
        .evr-card-stage { margin: 0; }
        @media (max-width: 1080px) {
          .evr-solution__inner { grid-template-columns: 1fr; row-gap: 56px; }
          .evr-solution__inner h2 { max-width: 20ch; }
          .evr-card-stage { max-width: 560px; }
        }
        @media (max-width: 560px) {
          .evr-solution__body { font-size: 17px; }
        }
        @media (max-width: 900px) {
          .ev-benefits-grid {
            grid-template-columns: 1fr !important;
          }
          .ev-benefits-grid > div {
            border-right: none !important;
            border-bottom: 1px solid rgba(14,20,24,0.08);
          }
          .ev-benefits-grid > div:last-child {
            border-bottom: none;
          }
        }
      `}</style>
    </section>
  );
}
