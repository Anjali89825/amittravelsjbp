import { Plane, Train, MapPin, Navigation, Heart, Building2, Bus, Crown, ArrowRight } from 'lucide-react'
import { requestBooking } from '../lib/booking'

const services = [
  { icon: Plane, title: 'Airport Pickup & Drop', desc: 'Timely airport transfers to and from Jabalpur airport.' },
  { icon: Train, title: 'Railway Station Transfer', desc: 'Comfortable pickup and drop service at Jabalpur railway station.' },
  { icon: MapPin, title: 'Local Taxi', desc: 'Reliable taxi service within Jabalpur city for any occasion.' },
  { icon: Navigation, title: 'Outstation Taxi', desc: 'One-way and round-trip travel to destinations across India.' },
  { icon: Heart, title: 'Wedding Travel', desc: 'Comfortable transportation for weddings and special events.' },
  { icon: Building2, title: 'Corporate Travel', desc: 'Professional transportation solutions for companies and teams.' },
  { icon: Bus, title: 'Tempo Traveller', desc: 'Group transportation for family trips and large parties.' },
  { icon: Crown, title: 'Urbania Rental', desc: 'Premium group travel in the Force Urbania van.' },
]

export default function Services() {
  return (
    <section id="services" className="section services-section">
      <div className="container">
        <div className="section-header reveal">
          <span className="eyebrow">What We Offer</span>
          <h2>Our Services</h2>
          <p className="subtitle">Comprehensive travel solutions for every need</p>
        </div>
        <div className="grid grid-4">
          {services.map((s, i) => (
            <div className="service-card reveal" key={s.title} style={{ transitionDelay: `${i * 60}ms` }}>
              <div className="service-icon"><s.icon size={22} /></div>
              <h4>{s.title}</h4>
              <p>{s.desc}</p>
              <button className="service-btn" onClick={requestBooking}>
                Book Now <ArrowRight size={14} />
              </button>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .services-section { background: var(--white); }
        .service-card {
          background: var(--gray-50);
          border-radius: var(--radius-lg);
          padding: 24px 20px;
          text-align: center;
          border: 1px solid var(--gray-100);
          transition: all var(--transition);
        }
        .service-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-lg);
          background: var(--white);
          border-color: var(--gold-500);
        }
        .service-icon {
          width: 52px; height: 52px;
          background: var(--navy-800);
          border-radius: 14px;
          display: flex; align-items: center; justify-content: center;
          color: var(--gold-500);
          margin: 0 auto 14px;
          transition: all 0.3s;
        }
        .service-card:hover .service-icon {
          background: var(--gold-500);
          color: var(--navy-900);
          transform: rotate(-5deg) scale(1.05);
        }
        .service-card h4 { margin-bottom: 8px; color: var(--navy-900); }
        .service-card p { font-size: 0.85rem; color: var(--gray-500); margin-bottom: 14px; }
        .service-btn {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          color: var(--navy-700);
          font-weight: 600;
          font-size: 0.8rem;
          transition: gap 0.2s;
          background: none; border: none;
        }
        .service-btn:hover { gap: 8px; color: var(--gold-600); }
      `}</style>
    </section>
  )
}
