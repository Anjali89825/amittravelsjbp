export default function PageHero({ eyebrow, title, subtitle }) {
  return (
    <section className="page-hero">
      <div className="container">
        {eyebrow && <span className="page-hero-eyebrow">{eyebrow}</span>}
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
      <style>{`
        .page-hero {
          background: linear-gradient(135deg, rgba(6,26,46,0.97) 0%, rgba(12,39,66,0.95) 50%, rgba(6,26,46,0.97) 100%);
          padding: 150px 0 56px;
          text-align: center;
        }
        .page-hero-eyebrow {
          display: inline-block;
          font-size: 0.85rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 2px;
          color: var(--gold-400);
          margin-bottom: 10px;
        }
        .page-hero h1 {
          color: var(--white);
          font-size: 2.4rem;
          margin-bottom: 8px;
        }
        .page-hero p {
          color: rgba(255,255,255,0.75);
          font-size: 1.05rem;
        }
        @media (max-width: 600px) {
          .page-hero { padding: 120px 0 40px; }
          .page-hero h1 { font-size: 1.8rem; }
        }
      `}</style>
    </section>
  )
}
