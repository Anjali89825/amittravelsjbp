import { useEffect, useState } from 'react'
import { Check, Users, Wind, Music, Briefcase, Zap, Tv, Sofa, ArrowRight } from 'lucide-react'
import { supabase } from '../lib/supabase'
import { requestBooking } from '../lib/booking'

const featureIcons = {
  'AC': Wind, 'Comfortable Seats': Sofa, 'Spacious Boot': Briefcase,
  'Music System': Music, 'Spacious Interior': Sofa, 'Premium Interior': Sofa,
  'Spacious Luggage': Briefcase, 'Pushback Seats': Sofa, 'Charging': Zap,
  'Comfortable Seating': Sofa, 'Luxury Interior': Sofa, 'Full AC': Wind,
  'Charging Points': Zap, 'LED Entertainment': Tv, 'Premium Seating': Sofa,
}



export default function Fleet() {
  const [vehicles, setVehicles] = useState([])

  useEffect(() => {
    supabase.from('fleet').select('*').order('sort_order').then(({ data }) => {
      if (data && data.length) setVehicles(data)
    })
  }, [])

  if (!vehicles.length) return null

  return (
    <section id="fleet" className="section fleet-section">
      <div className="container">
        <div className="section-header reveal">
          <span className="eyebrow">Our Vehicles</span>
          <h2>Our Fleet</h2>
          <p className="subtitle">Comfortable Vehicles for Every Journey</p>
        </div>
        <div className="grid grid-3">
          {vehicles.map((v, i) => (
            <div className="fleet-card reveal" key={v.id} style={{ transitionDelay: `${i * 80}ms` }}>
              <div className="fleet-image">
                <img src={v.image_url} alt={`${v.name} - ${v.category} taxi in Jabalpur`} />
                <div className="fleet-seats"><Users size={14} /> {v.seats}</div>
              </div>
              <div className="fleet-body">
                <span className="fleet-cat">{v.category}</span>
                <h3>{v.name}</h3>
                <div className="fleet-features">
                  {v.features.map((f) => {
                    const Icon = featureIcons[f] || Check
                    return <div className="fleet-feature" key={f}><Icon size={15} /> {f}</div>
                  })}
                </div>
                <button
                  className="btn btn-navy btn-sm fleet-btn"
                  onClick={requestBooking}
                >
                  Book Now <ArrowRight size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .fleet-section { background: var(--gray-50); }
        .fleet-card {
          background: var(--white);
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: var(--shadow-md);
          transition: all var(--transition);
          display: flex;
          flex-direction: column;
        }
        .fleet-card:hover {
          transform: translateY(-6px);
          box-shadow: var(--shadow-xl);
        }
        .fleet-image {
          position: relative;
          height: 200px;
          overflow: hidden;
        }
        .fleet-image img {
          width: 100%; height: 100%;
          object-fit: cover;
          transition: transform 0.4s;
        }
        .fleet-card:hover .fleet-image img { transform: scale(1.08); }
        .fleet-seats {
          position: absolute;
          top: 12px; right: 12px;
          background: rgba(6,26,46,0.9);
          color: var(--gold-400);
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 0.75rem;
          font-weight: 600;
          display: flex; align-items: center; gap: 4px;
        }
        .fleet-body { padding: 20px; display: flex; flex-direction: column; flex: 1; }
        .fleet-cat {
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: var(--gold-600);
        }
        .fleet-body h3 { margin: 4px 0 14px; }
        .fleet-features {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-bottom: 16px;
          flex: 1;
        }
        .fleet-feature {
          display: flex;
          align-items: center;
          gap: 4px;
          background: var(--gray-100);
          color: var(--gray-600);
          padding: 5px 10px;
          border-radius: 6px;
          font-size: 0.75rem;
          font-weight: 500;
        }
        .fleet-feature svg { color: var(--navy-500); }
        .fleet-btn { margin-top: auto; width: 100%; }
      `}</style>
    </section>
  )
}
