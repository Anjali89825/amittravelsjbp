import { ArrowRight, MapPin } from 'lucide-react'
import { whatsappLink } from '../lib/supabase'

const attractions = [
  {
    name: 'Dhuandhar Falls',
    img: 'https://images.pexels.com/photos/39256059/pexels-photo-39256059.jpeg?auto=compress&cs=tinysrgb&w=800',
    desc: 'Witness the spectacular smoke-cascade waterfall on the Narmada River.',
  },
  {
    name: 'Marble Rocks – Bhedaghat',
    img: 'https://images.pexels.com/photos/10483174/pexels-photo-10483174.jpeg?auto=compress&cs=tinysrgb&w=800',
    desc: 'Boat ride through towering marble cliffs on the Narmada River.',
  },
  {
    name: 'Balance Rock',
    img: 'https://images.pexels.com/photos/10483147/pexels-photo-10483147.jpeg?auto=compress&cs=tinysrgb&w=800',
    desc: 'A fascinating natural rock formation near Bhedaghat.',
  },
  {
    name: 'Kachnar Shiv Temple',
    img: 'https://images.pexels.com/photos/35775959/pexels-photo-35775959.jpeg?auto=compress&cs=tinysrgb&w=800',
    desc: 'A towering 76-foot Lord Shiva statue and temple complex.',
  },
  {
    name: 'Bargi Dam',
    img: 'https://images.pexels.com/photos/12435658/pexels-photo-12435658.jpeg?auto=compress&cs=tinysrgb&w=800',
    desc: 'Scenic dam and reservoir perfect for a relaxing outing.',
  },
  {
    name: 'Narmada Ghat',
    img: 'https://images.pexels.com/photos/36709053/pexels-photo-36709053.jpeg?auto=compress&cs=tinysrgb&w=800',
    desc: 'Peaceful riverside ghat ideal for evening visits.',
  },
]

export default function Sightseeing() {
  return (
    <section className="section sightseeing-section">
      <div className="container">
        <div className="section-header reveal">
          <span className="eyebrow"><MapPin size={14} /> Local Attractions</span>
          <h2>Explore the Best of Jabalpur</h2>
          <p className="subtitle">Discover Jabalpur's most popular attractions with a comfortable private taxi</p>
        </div>
        <div className="grid grid-3">
          {attractions.map((a, i) => (
            <div className="sight-card reveal" key={a.name} style={{ transitionDelay: `${i * 70}ms` }}>
              <div className="sight-image">
                <img src={a.img} alt={`${a.name} sightseeing in Jabalpur`} />
              </div>
              <div className="sight-body">
                <h3>{a.name}</h3>
                <p>{a.desc}</p>
                <a href={whatsappLink(`Hello Amit Travels, I want to book a Jabalpur sightseeing taxi covering ${a.name}. Please share details.`)} target="_blank" rel="noopener" className="sight-link">
                  Book Sightseeing Taxi <ArrowRight size={15} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .sightseeing-section { background: var(--navy-900); color: var(--gray-200); }
        .sightseeing-section .section-header h2 { color: var(--white); }
        .sightseeing-section .eyebrow { color: var(--gold-400); }
        .sightseeing-section .subtitle { color: rgba(255,255,255,0.7); }
        .sight-card {
          background: rgba(255,255,255,0.06);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: var(--radius-lg);
          overflow: hidden;
          transition: all var(--transition);
        }
        .sight-card:hover {
          transform: translateY(-6px);
          border-color: var(--gold-500);
          background: rgba(255,255,255,0.1);
        }
        .sight-image { height: 200px; overflow: hidden; }
        .sight-image img {
          width: 100%; height: 100%;
          object-fit: cover;
          transition: transform 0.4s;
        }
        .sight-card:hover .sight-image img { transform: scale(1.1); }
        .sight-body { padding: 20px; }
        .sight-body h3 { color: var(--white); margin-bottom: 6px; }
        .sight-body p { color: rgba(255,255,255,0.7); font-size: 0.875rem; margin-bottom: 14px; }
        .sight-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          color: var(--gold-400);
          font-weight: 600;
          font-size: 0.85rem;
          transition: gap 0.2s;
        }
        .sight-link:hover { gap: 10px; color: var(--gold-500); }
      `}</style>
    </section>
  )
}
