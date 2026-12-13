import { useEffect, useMemo, useState } from 'react'
import { supabase } from '../../lib/supabase'
import { Plus, Pencil, Trash2, X, Save, Search, CalendarDays, Phone, Car, Clock } from 'lucide-react'
import { AdminCRUDStyles } from './Fleet'

const emptySchedule = {
  customer_name: '', customer_phone: '', pickup_location: '', destination: '',
  trip_date: '', pickup_time: '09:00', return_date: '', passengers: '',
  vehicle_type: '', driver_name: '', driver_phone: '', trip_type: 'one-way',
  status: 'scheduled', fare_amount: '', notes: '',
}

const statusOptions = ['scheduled', 'in-progress', 'completed', 'cancelled']
const statusColors = {
  scheduled: 'var(--blue-500)', 'in-progress': 'var(--gold-600)',
  completed: 'var(--green-500)', cancelled: 'var(--red-500)',
}
const tripTypes = ['one-way', 'round-trip', 'multi-day']
const vehicleOptions = ['Sedan', 'MPV', 'Premium MPV', 'Mini Bus', 'Premium Van']

export default function Schedules() {
  const [items, setItems] = useState([])
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(emptySchedule)
  const [saving, setSaving] = useState(false)
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [dateFilter, setDateFilter] = useState('all')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const load = async () => {
    setLoading(true)
    const { data, error: loadError } = await supabase.from('schedules').select('*').order('trip_date', { ascending: true })
    if (loadError) setError('Could not load schedules. Please refresh and try again.')
    else setItems(data || [])
    setLoading(false)
  }

  useEffect(() => { load() }, [])

  const today = new Date().toISOString().split('T')[0]

  const filteredItems = useMemo(() => items.filter((item) => {
    const searchText = `${item.customer_name} ${item.customer_phone} ${item.destination} ${item.pickup_location} ${item.driver_name || ''}`.toLowerCase()
    const matchSearch = !query || searchText.includes(query.toLowerCase())
    const matchStatus = statusFilter === 'all' || item.status === statusFilter
    let matchDate = true
    if (dateFilter === 'upcoming') matchDate = item.trip_date >= today
    else if (dateFilter === 'past') matchDate = item.trip_date < today
    else if (dateFilter === 'today') matchDate = item.trip_date === today
    return matchSearch && matchStatus && matchDate
  }), [items, query, statusFilter, dateFilter, today])

  const stats = useMemo(() => ({
    total: items.length,
    scheduled: items.filter((i) => i.status === 'scheduled').length,
    inProgress: items.filter((i) => i.status === 'in-progress').length,
    completed: items.filter((i) => i.status === 'completed').length,
  }), [items])

  const updateForm = (field, value) => setForm((current) => ({ ...current, [field]: value }))
  const handleNew = () => { setForm(emptySchedule); setEditing('new'); setError(''); setMessage('') }
  const handleEdit = (item) => {
    setForm({
      ...emptySchedule, ...item,
      trip_date: item.trip_date || '',
      pickup_time: item.pickup_time || '09:00',
      return_date: item.return_date || '',
      passengers: item.passengers || '',
    })
    setEditing(item.id); setError(''); setMessage('')
  }
  const handleCancel = () => { setEditing(null); setForm(emptySchedule) }

  const handleSave = async () => {
    if (!form.customer_name.trim() || !form.customer_phone.trim() || !form.pickup_location.trim() || !form.destination.trim() || !form.trip_date) {
      setError('Customer name, phone, pickup location, destination, and trip date are required.')
      return
    }
    setSaving(true)
    setError('')
    const payload = {
      customer_name: form.customer_name.trim(),
      customer_phone: form.customer_phone.trim(),
      pickup_location: form.pickup_location.trim(),
      destination: form.destination.trim(),
      trip_date: form.trip_date,
      pickup_time: form.pickup_time || '09:00',
      return_date: form.return_date || null,
      passengers: form.passengers ? parseInt(form.passengers) : null,
      vehicle_type: form.vehicle_type || null,
      driver_name: form.driver_name.trim() || null,
      driver_phone: form.driver_phone.trim() || null,
      trip_type: form.trip_type,
      status: form.status,
      fare_amount: form.fare_amount.trim() || null,
      notes: form.notes.trim() || null,
      updated_at: new Date().toISOString(),
    }
    const result = editing === 'new'
      ? await supabase.from('schedules').insert(payload)
      : await supabase.from('schedules').update(payload).eq('id', editing)
    setSaving(false)
    if (result.error) {
      setError('Could not save this schedule. Please try again.')
      return
    }
    handleCancel()
    setMessage(editing === 'new' ? 'Trip scheduled successfully.' : 'Schedule updated successfully.')
    load()
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this scheduled trip?')) return
    const { error: deleteError } = await supabase.from('schedules').delete().eq('id', id)
    if (deleteError) setError('Could not delete this schedule.')
    else { setMessage('Schedule deleted successfully.'); load() }
  }

  const updateStatus = async (id, newStatus) => {
    const { error: updateError } = await supabase.from('schedules').update({ status: newStatus, updated_at: new Date().toISOString() }).eq('id', id)
    if (updateError) setError('Could not update the trip status.')
    else { setMessage(`Trip marked as ${newStatus}.`); load() }
  }

  const formatDate = (dateStr) => {
    if (!dateStr) return '-'
    return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
  }

  const isPastTrip = (tripDate) => tripDate < today

  return (
    <div className="crud-page">
      <div className="schedule-stats">
        <div className="schedule-stat-card"><CalendarDays size={20} /><div><b>{stats.total}</b><span>Total Trips</span></div></div>
        <div className="schedule-stat-card scheduled"><CalendarDays size={20} /><div><b>{stats.scheduled}</b><span>Scheduled</span></div></div>
        <div className="schedule-stat-card in-progress"><Clock size={20} /><div><b>{stats.inProgress}</b><span>In Progress</span></div></div>
        <div className="schedule-stat-card completed"><CalendarDays size={20} /><div><b>{stats.completed}</b><span>Completed</span></div></div>
      </div>

      <div className="crud-header">
        <p className="crud-count">{filteredItems.length} of {items.length} trips</p>
        <button className="btn btn-gold btn-sm" onClick={handleNew}><Plus size={16} /> Schedule Trip</button>
      </div>
      {message && <p className="crud-success" role="status">{message}</p>}
      {error && <p className="crud-error" role="alert">{error}</p>}

      <div className="schedule-filters">
        <label className="blog-search"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search customer, destination, driver..." /></label>
        <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
          <option value="all">All statuses</option>
          {statusOptions.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <select value={dateFilter} onChange={(event) => setDateFilter(event.target.value)}>
          <option value="all">All dates</option>
          <option value="today">Today</option>
          <option value="upcoming">Upcoming</option>
          <option value="past">Past</option>
        </select>
      </div>

      {loading ? <p className="empty-text">Loading schedules...</p> : (
        <div className="schedule-list">
          {filteredItems.map((item) => (
            <article className={`schedule-card ${isPastTrip(item.trip_date) && item.status === 'scheduled' ? 'overdue' : ''}`} key={item.id}>
              <div className="schedule-card-date">
                <span className="schedule-day">{new Date(item.trip_date + 'T00:00:00').getDate()}</span>
                <span className="schedule-month">{new Date(item.trip_date + 'T00:00:00').toLocaleDateString('en-IN', { month: 'short' })}</span>
              </div>
              <div className="schedule-card-body">
                <div className="schedule-card-top">
                  <h4>{item.customer_name}</h4>
                  <span className="schedule-status-badge" style={{ background: statusColors[item.status] || 'var(--gray-400)' }}>{item.status}</span>
                </div>
                <div className="schedule-card-route">
                  <span>{item.pickup_location}</span>
                  <span className="schedule-arrow">→</span>
                  <span>{item.destination}</span>
                </div>
                <div className="schedule-card-meta">
                  <span><Clock size={14} /> {item.pickup_time?.slice(0, 5)}</span>
                  {item.vehicle_type && <span><Car size={14} /> {item.vehicle_type}</span>}
                  {item.passengers && <span>{item.passengers} pax</span>}
                  {item.driver_name && <span>{item.driver_name}</span>}
                  {item.fare_amount && <span className="schedule-fare">{item.fare_amount}</span>}
                </div>
              </div>
              <div className="schedule-card-actions">
                <select value={item.status} onChange={(event) => updateStatus(item.id, event.target.value)} className="status-select" style={{ background: statusColors[item.status] }}>
                  {statusOptions.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
                <button onClick={() => handleEdit(item)} className="icon-btn edit" aria-label="Edit schedule"><Pencil size={15} /></button>
                <button onClick={() => handleDelete(item.id)} className="icon-btn danger" aria-label="Delete schedule"><Trash2 size={15} /></button>
              </div>
            </article>
          ))}
          {filteredItems.length === 0 && <p className="empty-text">No scheduled trips match these filters.</p>}
        </div>
      )}

      {editing && (
        <div className="crud-modal-overlay" onClick={handleCancel}>
          <div className="crud-modal" onClick={(event) => event.stopPropagation()}>
            <div className="crud-modal-header">
              <h3>{editing === 'new' ? 'Schedule a Trip' : 'Edit Scheduled Trip'}</h3>
              <button onClick={handleCancel} aria-label="Close"><X size={20} /></button>
            </div>
            <div className="crud-modal-body">
              <div className="crud-form-grid">
                <label>Customer Name<input value={form.customer_name} onChange={(event) => updateForm('customer_name', event.target.value)} required /></label>
                <label>Customer Phone<input value={form.customer_phone} onChange={(event) => updateForm('customer_phone', event.target.value)} required /></label>
              </div>
              <div className="crud-form-grid">
                <label>Pickup Location<input value={form.pickup_location} onChange={(event) => updateForm('pickup_location', event.target.value)} required /></label>
                <label>Destination<input value={form.destination} onChange={(event) => updateForm('destination', event.target.value)} required /></label>
              </div>
              <div className="crud-form-grid">
                <label>Trip Date<input type="date" value={form.trip_date} onChange={(event) => updateForm('trip_date', event.target.value)} required /></label>
                <label>Pickup Time<input type="time" value={form.pickup_time || '09:00'} onChange={(event) => updateForm('pickup_time', event.target.value)} /></label>
                <label>Return Date<input type="date" value={form.return_date || ''} onChange={(event) => updateForm('return_date', event.target.value)} /></label>
                <label>Passengers<input type="number" min="1" value={form.passengers || ''} onChange={(event) => updateForm('passengers', event.target.value)} /></label>
              </div>
              <div className="crud-form-grid">
                <label>Trip Type<select value={form.trip_type} onChange={(event) => updateForm('trip_type', event.target.value)}>{tripTypes.map((t) => <option key={t}>{t}</option>)}</select></label>
                <label>Vehicle<select value={form.vehicle_type || ''} onChange={(event) => updateForm('vehicle_type', event.target.value)}><option value="">Select vehicle</option>{vehicleOptions.map((v) => <option key={v}>{v}</option>)}</select></label>
                <label>Driver Name<input value={form.driver_name || ''} onChange={(event) => updateForm('driver_name', event.target.value)} /></label>
                <label>Driver Phone<input value={form.driver_phone || ''} onChange={(event) => updateForm('driver_phone', event.target.value)} /></label>
              </div>
              <div className="crud-form-grid">
                <label>Status<select value={form.status} onChange={(event) => updateForm('status', event.target.value)}>{statusOptions.map((s) => <option key={s}>{s}</option>)}</select></label>
                <label>Fare Amount<input value={form.fare_amount || ''} onChange={(event) => updateForm('fare_amount', event.target.value)} placeholder="₹5,000" /></label>
              </div>
              <label className="crud-form-full">Notes<textarea value={form.notes || ''} onChange={(event) => updateForm('notes', event.target.value)} rows={3} /></label>
            </div>
            <div className="crud-modal-footer">
              <button className="btn btn-outline btn-sm" onClick={handleCancel}>Cancel</button>
              <button className="btn btn-gold btn-sm" onClick={handleSave} disabled={saving}><Save size={16} /> {saving ? 'Saving...' : 'Save Trip'}</button>
            </div>
          </div>
        </div>
      )}

      <AdminCRUDStyles />
      <style>{`
        .schedule-stats{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:14px;margin-bottom:22px}
        .schedule-stat-card{display:flex;align-items:center;gap:12px;padding:16px;background:var(--white);border-radius:var(--radius-md);box-shadow:var(--shadow-sm)}
        .schedule-stat-card svg{color:var(--navy-800);flex-shrink:0}
        .schedule-stat-card.scheduled svg{color:var(--blue-500)}
        .schedule-stat-card.in-progress svg{color:var(--gold-600)}
        .schedule-stat-card.completed svg{color:var(--green-500)}
        .schedule-stat-card b{font-size:1.4rem;font-weight:800;color:var(--navy-900);display:block;line-height:1}
        .schedule-stat-card span{font-size:.78rem;color:var(--gray-500)}
        .schedule-filters{display:flex;gap:10px;margin-bottom:18px;flex-wrap:wrap}
        .schedule-filters select{border:2px solid var(--gray-200);border-radius:8px;padding:0 10px;background:var(--white);color:var(--gray-700)}
        .schedule-list{display:flex;flex-direction:column;gap:12px}
        .schedule-card{display:flex;gap:16px;align-items:center;background:var(--white);border-radius:var(--radius-md);padding:16px;box-shadow:var(--shadow-sm);transition:box-shadow .2s}
        .schedule-card:hover{box-shadow:var(--shadow-md)}
        .schedule-card.overdue{border-left:4px solid var(--red-500)}
        .schedule-card-date{width:52px;height:52px;border-radius:12px;background:var(--navy-900);color:var(--gold-500);display:flex;flex-direction:column;align-items:center;justify-content:center;flex-shrink:0}
        .schedule-card-date .schedule-day{font-size:1.3rem;font-weight:800;line-height:1}
        .schedule-card-date .schedule-month{font-size:.7rem;text-transform:uppercase;letter-spacing:.5px;margin-top:2px}
        .schedule-card-body{flex:1;min-width:0}
        .schedule-card-top{display:flex;align-items:center;gap:10px}
        .schedule-card-top h4{color:var(--navy-900);font-size:.95rem}
        .schedule-status-badge{display:inline-block;padding:3px 10px;border-radius:12px;font-size:.68rem;font-weight:700;color:var(--white);text-transform:capitalize;white-space:nowrap}
        .schedule-card-route{display:flex;align-items:center;gap:8px;font-size:.85rem;color:var(--gray-600);margin:6px 0}
        .schedule-arrow{color:var(--gold-600);font-weight:700}
        .schedule-card-meta{display:flex;flex-wrap:wrap;gap:14px;font-size:.78rem;color:var(--gray-500)}
        .schedule-card-meta span{display:inline-flex;align-items:center;gap:4px}
        .schedule-card-meta svg{color:var(--navy-500)}
        .schedule-fare{font-weight:700;color:var(--green-600)}
        .schedule-card-actions{display:flex;align-items:center;gap:8px;flex-shrink:0}
        .status-select{padding:4px 10px;border-radius:12px;font-size:.72rem;font-weight:600;color:var(--white);border:0;cursor:pointer;text-transform:capitalize}
        .status-select option{color:var(--navy-900)}
        .crud-success,.crud-error{padding:10px 14px;border-radius:8px;margin-bottom:16px;font-size:.85rem}
        .crud-success{color:var(--green-600);background:rgba(34,197,94,.1)}
        .crud-error{color:var(--red-500);background:rgba(239,68,68,.08)}
        .crud-modal-body textarea{width:100%;padding:10px 12px;border:2px solid var(--gray-200);border-radius:8px;font:inherit;resize:vertical;outline:none}
        .crud-modal-body textarea:focus{border-color:var(--gold-500)}
        @media(max-width:700px){.schedule-card{flex-wrap:wrap}.schedule-card-actions{width:100%;padding-left:68px}}
      `}</style>
    </div>
  )
}
