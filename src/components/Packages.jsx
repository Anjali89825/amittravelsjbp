import { useEffect, useState } from 'react'
import { ArrowRight, MapPin } from 'lucide-react'
import { supabase, whatsappLink } from '../lib/supabase'

export default function Packages() {
  const [packages, setPackages] = useState([])

  useEffect(() => {
    supabase.from('packages').select('*').eq('published', true).order('sort_order').then(({ data }) => {
      if (data) setPackages(data)
    })
  }, [])

  if (!packages.length) return null

  return (
    <section id="packages" className="section packages-section">
      <div className="container">
        <div className="section-header reveal">
          <span className="eyebrow"><MapPin size={14} /> Tour Packages</span>
          <h2>Popular Tour Packages</h2>
          <p className="subtitle">Curated travel experiences from Jabalpur</p>
        </div>
        <div className="grid grid-3">
          {packages.map((p, i) => (
            <div className="pkg-card reveal" key={p.id} style={{ transitionDelay: `${i * 60}ms` }}>
              <div className="pkg-image">
                <img src={p.image_url} alt={`${p.title} tour package from Jabalpur`} />
              </div>
              <div className="pkg-body">
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                {p.vehicle_options && p.vehicle_options.length > 0 && (
                  <div className="pkg-vehicles">
                    {p.vehicle_options.map((v) => <span key={v} className="pkg-vtag">{v}</span>)}
                  </div>
                )}
                <a href={whatsappLink(`Hello Amit Travels, I'm interested in the "${p.title}" package. Please share the best quote.`)} target="_blank" rel="noopener" className="btn btn-gold btn-sm pkg-btn">
                  Get Best Quote <ArrowRight size={15} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .packages-section { background: var(--gray-50); }
        .pkg-card {
          background: var(--white);
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: var(--shadow-md);
          transition: all var(--transition);
          display: flex;
          flex-direction: column;
        }
        .pkg-card:hover {
          transform: translateY(-6px);
          box-shadow: var(--shadow-xl);
        }
        .pkg-image { height: 180px; overflow: hidden; }
        .pkg-image img {
          width: 100%; height: 100%;
          object-fit: cover;
          transition: transform 0.4s;
        }
        .pkg-card:hover .pkg-image img { transform: scale(1.1); }
        .pkg-body { padding: 18px; display: flex; flex-direction: column; flex: 1; }
        .pkg-body h3 { margin-bottom: 6px; font-size: 1.1rem; }
        .pkg-body p { font-size: 0.85rem; color: var(--gray-600); margin-bottom: 12px; }
        .pkg-vehicles { display: flex; flex-wrap: wrap; gap: 4px; margin-bottom: 12px; }
        .pkg-vtag {
          background: var(--gray-100);
          color: var(--navy-700);
          padding: 3px 8px;
          border-radius: 4px;
          font-size: 0.7rem;
          font-weight: 500;
        }
        .pkg-btn { margin-top: auto; width: 100%; }
      `}</style>
    </section>
  )
}
