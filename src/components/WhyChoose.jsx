import { Check, Star, Users, Clock, Car, IndianRupee, Phone, MessageCircle, Shield } from 'lucide-react'

const points = [
  { icon: Star, text: '5.0 Google Rating' },
  { icon: Users, text: '222+ Google Reviews' },
  { icon: Clock, text: '24/7 Availability' },
  { icon: Car, text: 'Experienced Drivers' },
  { icon: Shield, text: 'Clean Vehicles' },
  { icon: Check, text: 'Comfortable Travel' },
  { icon: Check, text: 'Local & Outstation Service' },
  { icon: IndianRupee, text: 'Transparent Pricing' },
  { icon: MessageCircle, text: 'Easy WhatsApp Booking' },
  { icon: Phone, text: 'Professional Customer Support' },
]

export default function WhyChoose() {
  return (
    <section className="section why-section">
      <div className="container">
        <div className="why-grid">
          <div className="why-left reveal">
            <span className="eyebrow">Our Promise</span>
            <h2>Why Choose Amit Travels?</h2>
            <p>We are committed to providing the best taxi and car rental experience in Jabalpur. Here's what makes us the trusted choice for thousands of travellers.</p>
            <div className="why-image">
              <img src="/whychoose.jpeg" alt="Amit Travels taxi service in Jabalpur" />
            </div>
          </div>
          <div className="why-right reveal">
            {points.map((p, i) => (
              <div className="why-item" key={p.text} style={{ transitionDelay: `${i * 50}ms` }}>
                <div className="why-icon"><p.icon size={18} /></div>
                <span>{p.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`
        .why-section { background: var(--white); }
        .why-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 50px;
          align-items: center;
        }
        .why-left .eyebrow {
          display: inline-block;
          font-size: 0.85rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 2px;
          color: var(--gold-600);
          margin-bottom: 12px;
        }
        .why-left h2 { margin-bottom: 12px; }
        .why-left p { color: var(--gray-600); margin-bottom: 24px; }
        .why-image img {
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-lg);
          width: 100%;
          height: 280px;
          object-fit: cover;
        }
        .why-right {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }
        .why-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 16px;
          background: var(--gray-50);
          border-radius: var(--radius-md);
          border: 1px solid var(--gray-100);
          transition: all 0.2s;
          font-weight: 600;
          font-size: 0.9rem;
          color: var(--navy-900);
        }
        .why-item:hover {
          border-color: var(--gold-500);
          transform: translateX(4px);
        }
        .why-icon {
          width: 36px; height: 36px;
          background: var(--navy-800);
          color: var(--gold-500);
          border-radius: 10px;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
        @media (max-width: 800px) {
          .why-grid { grid-template-columns: 1fr; gap: 30px; }
        }
        @media (max-width: 500px) {
          .why-right { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  )
}
