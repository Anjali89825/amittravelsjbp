import { useEffect, useState } from 'react'
import { ArrowRight, MapPin } from 'lucide-react'
import { supabase, whatsappLink } from '../lib/supabase'

export default function Destinations() {
  const [spiritual, setSpiritual] = useState([])
  const [outstation, setOutstation] = useState([])

  useEffect(() => {
    supabase.from('destinations').select('*').order('sort_order').then(({ data }) => {
      if (data) {
        setSpiritual(data.filter((d) => d.type === 'spiritual'))
        setOutstation(data.filter((d) => d.type === 'outstation'))
      }
    })
  }, [])

  const renderCard = (d) => (
    <div className="dest-card reveal" key={d.id}>
      <div className="dest-image">
        <img src={d.image_url} alt={`Taxi service from Jabalpur to ${d.name}`} />
        <div className="dest-overlay" />
      </div>
      <div className="dest-body">
        <h3>{d.name}</h3>
        <p>{d.description}</p>
        {d.travel_info && <p className="dest-info">{d.travel_info}</p>}
        {d.vehicles && d.vehicles.length > 0 && (
          <div className="dest-vehicles">
            {d.vehicles.map((v) => <span key={v} className="dest-vtag">{v}</span>)}
          </div>
        )}
        <a href={whatsappLink(`Hello Amit Travels, I want to travel from Jabalpur to ${d.name}. Please share fare details.`)} target="_blank" rel="noopener" className="btn btn-gold btn-sm dest-btn">
          Get Quote <ArrowRight size={15} />
        </a>
      </div>
    </div>
  )

  return (
    <>
      {spiritual.length > 0 && (
        <section id="destinations" className="section dest-section">
          <div className="container">
            <div className="section-header reveal">
              <span className="eyebrow"><MapPin size={14} /> Pilgrimage Routes</span>
              <h2>Spiritual Destinations from Jabalpur</h2>
              <p className="subtitle">Comfortable pilgrimage travel to India's most sacred destinations</p>
            </div>
            <div className="grid grid-4">
              {spiritual.map(renderCard)}
            </div>
          </div>
        </section>
      )}

      {outstation.length > 0 && (
        <section className="section dest-section dest-outstation">
          <div className="container">
            <div className="section-header reveal">
              <span className="eyebrow"><MapPin size={14} /> Outstation Routes</span>
              <h2>Popular Destinations from Jabalpur</h2>
              <p className="subtitle">Explore incredible destinations with our reliable taxi service</p>
            </div>
            <div className="grid grid-3">
              {outstation.map(renderCard)}
            </div>
          </div>
        </section>
      )}

      <style>{`
        .dest-section { background: var(--white); }
        .dest-outstation { background: var(--gray-50); }
        .dest-card {
          background: var(--white);
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: var(--shadow-md);
          transition: all var(--transition);
          display: flex;
          flex-direction: column;
        }
        .dest-card:hover {
          transform: translateY(-6px);
          box-shadow: var(--shadow-xl);
        }
        .dest-image {
          position: relative;
          height: 180px;
          overflow: hidden;
        }
        .dest-image img {
          width: 100%; height: 100%;
          object-fit: cover;
          transition: transform 0.4s;
        }
        .dest-card:hover .dest-image img { transform: scale(1.1); }
        .dest-overlay {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 60px;
          background: linear-gradient(transparent, rgba(0,0,0,0.5));
        }
        .dest-body { padding: 18px; display: flex; flex-direction: column; flex: 1; }
        .dest-body h3 { margin-bottom: 6px; }
        .dest-body p { font-size: 0.85rem; color: var(--gray-600); margin-bottom: 4px; }
        .dest-info { color: var(--gray-500) !important; font-size: 0.8rem !important; }
        .dest-vehicles {
          display: flex;
          flex-wrap: wrap;
          gap: 4px;
          margin: 10px 0;
        }
        .dest-vtag {
          background: var(--navy-50, #eef4fb);
          background: var(--gray-100);
          color: var(--navy-700);
          padding: 3px 8px;
          border-radius: 4px;
          font-size: 0.7rem;
          font-weight: 500;
        }
        .dest-btn { margin-top: auto; width: 100%; }
      `}</style>
    </>
  )
}
