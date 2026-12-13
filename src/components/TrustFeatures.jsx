import { Shield, Clock, Car, IndianRupee, UserCheck, Headphones } from 'lucide-react'

const features = [
  { icon: Shield, title: 'Safe Travel', desc: 'Experienced and professional drivers with well-maintained vehicles for a secure journey every time.' },
  { icon: Clock, title: '24/7 Service', desc: 'Book a taxi whenever you need it, day or night. We are always ready when you are.' },
  { icon: Car, title: 'Comfortable Fleet', desc: 'Clean, comfortable and air-conditioned vehicles for every journey, from sedans to group vans.' },
  { icon: IndianRupee, title: 'Affordable Pricing', desc: 'Competitive and transparent travel pricing with no hidden charges. What you see is what you pay.' },
  { icon: UserCheck, title: 'Experienced Drivers', desc: 'Professional drivers who know Jabalpur and surrounding routes including Kanha, Bandhavgarh, Pachmarhi and more.' },
  { icon: Headphones, title: 'Customer Support', desc: 'Quick assistance through phone and WhatsApp, anytime you need help before, during, or after your trip.' },
]

export default function TrustFeatures() {
  return (
    <section className="section trust-section">
      <div className="container">
        <div className="section-header reveal">
          <span className="eyebrow">Why Travel With Us</span>
          <h2>Travel With Confidence</h2>
          <p className="subtitle">Your safety and comfort are our top priority</p>
        </div>

        <div className="trust-grid">
          {features.map((f) => (
            <div className="trust-card" key={f.title}>
              <div className="trust-card-icon"><f.icon size={26} /></div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .trust-section { background: var(--gray-50); }
        .trust-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
          margin-top: 16px;
        }
        .trust-card {
          background: var(--white);
          border-radius: var(--radius-lg);
          padding: 28px 24px;
          border: 1px solid var(--gray-100);
          box-shadow: var(--shadow-sm);
          transition: transform 0.25s, box-shadow 0.25s;
        }
        .trust-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-lg);
        }
        .trust-card-icon {
          width: 52px; height: 52px;
          background: var(--gold-500);
          color: var(--navy-900);
          border-radius: 14px;
          display: flex; align-items: center; justify-content: center;
          margin-bottom: 16px;
        }
        .trust-card h3 {
          font-family: var(--font-heading);
          font-size: 1.1rem;
          font-weight: 800;
          margin-bottom: 8px;
          color: var(--navy-900);
        }
        .trust-card p {
          font-size: 0.92rem;
          color: var(--gray-600);
          line-height: 1.55;
        }
        @media (max-width: 900px) {
          .trust-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 600px) {
          .trust-grid { grid-template-columns: 1fr; gap: 16px; }
          .trust-card { padding: 22px 20px; }
        }
      `}</style>
    </section>
  )
}
