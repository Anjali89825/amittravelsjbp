import { useState } from 'react'
import { Loader2, CheckCircle, Send } from 'lucide-react'
import { supabase, whatsappLink } from '../lib/supabase'

const tripTypes = ['Local', 'One Way', 'Round Trip', 'Airport', 'Railway Station', 'Sightseeing', 'Outstation']
const vehicleTypes = ['Swift Dzire', 'Ertiga', 'Innova Crysta', 'Tempo Traveller', 'Force Urbania']

export default function BookingForm({ compact = false, source = 'website' }) {
  const [form, setForm] = useState({
    name: '', phone: '', pickup: '', destination: '',
    travel_date: '', passengers: '', vehicle_type: '', trip_type: ''
  })
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')
    setError('')
    const payload = {
      name: form.name,
      phone: form.phone,
      pickup: form.pickup,
      destination: form.destination,
      travel_date: form.travel_date || null,
      passengers: form.passengers ? parseInt(form.passengers) : null,
      vehicle_type: form.vehicle_type,
      trip_type: form.trip_type,
      source,
    }
    const { error: insertError } = await supabase.from('leads').insert(payload)
    if (insertError) {
      setStatus('error')
      setError('Something went wrong. Please try calling us directly.')
      return
    }
    setStatus('success')
  }

  if (status === 'success') {
    const waMsg = `Hello Amit Travels, I want to book a taxi.\nName: ${form.name}\nPhone: ${form.phone}\nPickup: ${form.pickup}\nDestination: ${form.destination}\nDate: ${form.travel_date}\nPassengers: ${form.passengers}\nVehicle: ${form.vehicle_type}\nTrip Type: ${form.trip_type}`
    return (
      <div className="booking-success">
        <CheckCircle size={48} />
        <h4>Booking Request Sent!</h4>
        <p>Thank you {form.name}. We'll contact you shortly on {form.phone}.</p>
        <a href={whatsappLink(waMsg)} target="_blank" rel="noopener" className="btn btn-green btn-sm">
          Also send on WhatsApp
        </a>
        <button className="btn btn-outline btn-sm" onClick={() => { setStatus('idle'); setForm({ name:'', phone:'', pickup:'', destination:'', travel_date:'', passengers:'', vehicle_type:'', trip_type:'' }) }}>
          New Booking
        </button>
        <style>{`
          .booking-success {
            text-align: center;
            padding: 32px 20px;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 12px;
          }
          .booking-success svg { color: var(--green-500); }
          .booking-success h4 { color: var(--navy-900); }
          .booking-success p { color: var(--gray-600); font-size: 0.9rem; }
          .booking-success .btn { margin-top: 8px; }
        `}</style>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className={`booking-form ${compact ? 'compact' : ''}`}>
      {!compact && <h3>Get Instant Quote</h3>}
      {!compact && <p className="bf-sub">Fill in your trip details and we'll get back to you immediately.</p>}
      <div className="bf-grid">
        <div className="bf-field">
          <input name="name" value={form.name} onChange={handleChange} placeholder="Your Name *" required />
        </div>
        <div className="bf-field">
          <input name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="Phone Number *" required />
        </div>
        <div className="bf-field">
          <input name="pickup" value={form.pickup} onChange={handleChange} placeholder="Pickup Location" />
        </div>
        <div className="bf-field">
          <input name="destination" value={form.destination} onChange={handleChange} placeholder="Destination" />
        </div>
        <div className="bf-field">
          <input name="travel_date" type="date" value={form.travel_date} onChange={handleChange} />
        </div>
        <div className="bf-field">
          <input name="passengers" type="number" min="1" value={form.passengers} onChange={handleChange} placeholder="Passengers" />
        </div>
        <div className="bf-field">
          <select name="vehicle_type" value={form.vehicle_type} onChange={handleChange}>
            <option value="">Vehicle Type</option>
            {vehicleTypes.map((v) => <option key={v} value={v}>{v}</option>)}
          </select>
        </div>
        <div className="bf-field">
          <select name="trip_type" value={form.trip_type} onChange={handleChange}>
            <option value="">Trip Type</option>
            {tripTypes.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
      </div>
      <button type="submit" className="btn btn-gold btn-lg" disabled={status === 'loading'}>
        {status === 'loading' ? <><Loader2 size={18} className="spin" /> Sending...</> : <><Send size={18} /> Get Instant Quote</>}
      </button>
      {error && <p className="bf-error">{error}</p>}
      <style>{`
        .booking-form {
          background: var(--white);
          border-radius: var(--radius-lg);
          padding: 28px;
          box-shadow: var(--shadow-xl);
        }
        .booking-form.compact { padding: 20px; }
        .booking-form h3 {
          color: var(--navy-900);
          margin-bottom: 4px;
        }
        .bf-sub {
          color: var(--gray-500);
          font-size: 0.875rem;
          margin-bottom: 20px;
        }
        .bf-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
          margin-bottom: 16px;
        }
        .booking-form.compact .bf-grid {
          grid-template-columns: 1fr;
        }
        .bf-field input, .bf-field select {
          width: 100%;
          padding: 12px 14px;
          border: 2px solid var(--gray-200);
          border-radius: var(--radius-sm);
          font-family: var(--font-body);
          font-size: 0.9rem;
          color: var(--gray-800);
          background: var(--gray-50);
          transition: border-color 0.2s;
        }
        .bf-field input:focus, .bf-field select:focus {
          outline: none;
          border-color: var(--gold-500);
          background: var(--white);
        }
        .bf-field input::placeholder { color: var(--gray-400); }
        .booking-form .btn { width: 100%; }
        .bf-error { color: var(--red-500); font-size: 0.85rem; text-align: center; margin-top: 10px; }
        .spin { animation: spin 0.8s linear infinite; }
        @keyframes spin { from { transform: rotate(0); } to { transform: rotate(360deg); } }
        @media (max-width: 600px) {
          .bf-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </form>
  )
}
