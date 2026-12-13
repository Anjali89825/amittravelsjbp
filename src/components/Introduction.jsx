import { Check, ArrowRight } from 'lucide-react'
import { requestBooking } from '../lib/booking'

const services = [
  'Local taxi service', 'Car rental', 'Outstation taxi', 'Airport transfer',
  'Railway station transfer', 'Jabalpur sightseeing', 'Corporate travel',
  'Family travel', 'Wedding transportation', 'Tempo Traveller',
  'Force Urbania', 'One-way taxi', 'Round-trip taxi',
]

export default function Introduction() {
  return (
    <section id="about" className="section intro-section">
      <div className="container">
        <div className="intro-grid">
          <div className="intro-text reveal">
            <span className="eyebrow">About Amit Travels</span>
            <h2>Taxi & Car Rental Service in Jabalpur</h2>
            <p>
              Amit Travels is a trusted car rental and taxi service provider in Jabalpur, offering safe, comfortable and reliable transportation for every kind of journey. Whether you need a quick local ride, an outstation trip, an airport transfer, or a group tour in a Tempo Traveller or Force Urbania, we have the right vehicle for you.
            </p>
            <p>
              Our experienced drivers know Jabalpur and surrounding routes including Kanha, Bandhavgarh, Pachmarhi, Amarkantak, Khajuraho, Pench, Ayodhya, Varanasi, and more. We pride ourselves on punctuality, clean vehicles, and transparent pricing — making us the preferred choice for families, corporate clients, and pilgrims alike.
            </p>
            <div className="intro-list">
              {services.map((s) => (
                <div className="intro-item" key={s}>
                  <Check size={16} /> {s}
                </div>
              ))}
            </div>
            <button className="btn btn-gold" onClick={requestBooking}>
              Book Your Ride <ArrowRight size={18} />
            </button>
          </div>
          <div className="intro-image reveal">
            <img src="https://images.pexels.com/photos/3576685/pexels-photo-3576685.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Comfortable highway travel with Amit Travels taxi service in Jabalpur" />
            <div className="intro-stat-card">
              <div className="stat-number">5.0</div>
              <div className="stat-label">Google Rating</div>
              <div className="stat-reviews">222+ Reviews</div>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        .intro-section { background: var(--white); }
        .intro-grid {
          display: grid;
          grid-template-columns: 1.3fr 1fr;
          gap: 50px;
          align-items: center;
        }
        .intro-text .eyebrow {
          display: inline-block;
          font-size: 0.85rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 2px;
          color: var(--gold-600);
          margin-bottom: 12px;
        }
        .intro-text h2 { margin-bottom: 16px; }
        .intro-text p {
          color: var(--gray-600);
          margin-bottom: 16px;
          font-size: 1rem;
        }
        .intro-list {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 8px 16px;
          margin: 24px 0;
        }
        .intro-item {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.9rem;
          color: var(--gray-700);
          font-weight: 500;
        }
        .intro-item svg { color: var(--green-500); flex-shrink: 0; }
        .intro-text .btn { margin-top: 8px; }
        .intro-image {
          position: relative;
        }
        .intro-image img {
          border-radius: var(--radius-xl);
          box-shadow: var(--shadow-lg);
          width: 100%;
          height: 500px;
          object-fit: cover;
        }
        .intro-stat-card {
          position: absolute;
          bottom: -20px;
          left: -20px;
          background: var(--navy-900);
          border-radius: var(--radius-lg);
          padding: 20px 28px;
          text-align: center;
          box-shadow: var(--shadow-xl);
        }
        .stat-number {
          font-family: var(--font-heading);
          font-size: 2.5rem;
          font-weight: 800;
          color: var(--gold-500);
          line-height: 1;
        }
        .stat-label {
          color: var(--white);
          font-size: 0.85rem;
          font-weight: 600;
          margin-top: 4px;
        }
        .stat-reviews {
          color: var(--gray-400);
          font-size: 0.75rem;
          margin-top: 2px;
        }
        @media (max-width: 900px) {
          .intro-grid { grid-template-columns: 1fr; gap: 40px; }
          .intro-image img { height: 400px; }
          .intro-stat-card { left: 50%; transform: translateX(-50%); bottom: -20px; }
        }
        @media (max-width: 600px) {
          .intro-list { grid-template-columns: 1fr; }
          .intro-image img { height: 300px; }
        }
      `}</style>
    </section>
  )
}
