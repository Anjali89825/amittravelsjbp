import { Sofa, Wind, Zap, Tv, Armchair, Users, MessageCircle } from 'lucide-react'
import { whatsappLink } from '../lib/supabase'

const useCases = [
  'Family trips', 'Corporate outings', 'Weddings', 'Pilgrimage tours',
  'School/college trips', 'Airport group transfers', 'Sightseeing', 'Long-distance travel',
]

const features = [
  { icon: Sofa, title: 'Luxury Pushback Seats', desc: 'Reclining seats for maximum comfort on long journeys.' },
  { icon: Wind, title: 'Full AC Cabin', desc: 'Powerful air conditioning throughout the entire cabin.' },
  { icon: Zap, title: 'Charging Points', desc: 'Keep your devices charged on every trip.' },
  { icon: Tv, title: 'Entertainment System', desc: 'LED entertainment system for a enjoyable ride.' },
  { icon: Armchair, title: 'Premium Interior', desc: 'Elegant and spacious interior designed for comfort.' },
  { icon: Users, title: '13–17 Seater', desc: 'Perfect for mid-size groups and family gatherings.' },
]

export default function Urbania() {
  return (
    <section id="urbania" className="section urbania-section">
      <div className="urbania-bg">
        <img src="/Urbania.png" alt="Force Urbania premium van interior" />
        <div className="urbania-overlay" />
      </div>
      <div className="container urbania-content">
        <div className="section-header reveal" style={{ marginBottom: '40px' }}>
          <span className="eyebrow" style={{ color: 'var(--gold-400)' }}>Premium Group Travel</span>
          <h2 style={{ color: 'var(--white)' }}>Book Force Urbania in Jabalpur</h2>
          <p className="subtitle" style={{ color: 'rgba(255,255,255,0.8)' }}>Premium Group Travel with Comfort, Space & Style</p>
        </div>
        <div className="urbania-uses reveal">
          {useCases.map((u) => <span key={u} className="urbania-use">{u}</span>)}
        </div>
        <div className="grid grid-3 urbania-features">
          {features.map((f, i) => (
            <div className="urbania-card reveal" key={f.title} style={{ transitionDelay: `${i * 60}ms` }}>
              <div className="urbania-card-icon"><f.icon size={22} /></div>
              <h4>{f.title}</h4>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
        <div className="urbania-cta reveal">
          <a href={whatsappLink('Hello Amit Travels, I want to book Force Urbania in Jabalpur. Please share availability and fare details.')} target="_blank" rel="noopener" className="btn btn-gold btn-lg">
            <MessageCircle size={20} /> Book Urbania on WhatsApp
          </a>
        </div>
      </div>
      <style>{`
        .urbania-section {
          position: relative;
          overflow: hidden;
        }
        .urbania-bg {
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          z-index: 0;
        }
        .urbania-bg img { width: 100%; height: 100%; object-fit: cover; }
        .urbania-overlay {
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          background: linear-gradient(135deg, rgba(6,26,46,0.95) 0%, rgba(12,39,66,0.9) 100%);
        }
        .urbania-content { position: relative; z-index: 1; }
        .urbania-uses {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          justify-content: center;
          margin-bottom: 40px;
        }
        .urbania-use {
          background: rgba(245,179,1,0.15);
          border: 1px solid rgba(245,179,1,0.3);
          color: var(--gold-400);
          padding: 8px 18px;
          border-radius: 20px;
          font-size: 0.85rem;
          font-weight: 600;
        }
        .urbania-card {
          background: rgba(255,255,255,0.08);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255,255,255,0.12);
          border-radius: var(--radius-lg);
          padding: 24px;
          transition: all var(--transition);
        }
        .urbania-card:hover {
          background: rgba(255,255,255,0.12);
          transform: translateY(-4px);
          border-color: var(--gold-500);
        }
        .urbania-card-icon {
          width: 48px; height: 48px;
          background: var(--gold-500);
          border-radius: 12px;
          display: flex; align-items: center; justify-content: center;
          color: var(--navy-900);
          margin-bottom: 14px;
        }
        .urbania-card h4 { color: var(--white); margin-bottom: 6px; }
        .urbania-card p { color: rgba(255,255,255,0.7); font-size: 0.85rem; }
        .urbania-cta { text-align: center; margin-top: 40px; }
      `}</style>
    </section>
  )
}
