import { useState, useEffect } from 'react'
import { supabase } from '../../lib/supabase'
import { Search, Phone, Trash2, X } from 'lucide-react'

const statusOptions = ['new', 'contacted', 'quoted', 'confirmed', 'completed', 'cancelled']
const statusColors = {
  new: 'var(--blue-500)', contacted: 'var(--amber-500)', quoted: 'var(--gold-600)',
  confirmed: 'var(--green-500)', completed: 'var(--navy-600)', cancelled: 'var(--red-500)',
}
const sourceLabels = {
  website: 'Website', google: 'Google', organic: 'Organic Search',
  whatsapp: 'WhatsApp', social: 'Social Media', direct: 'Direct', chatbot: 'Chatbot',
}

export default function Leads() {
  const [leads, setLeads] = useState([])
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [selected, setSelected] = useState(null)
  const [notes, setNotes] = useState('')

  const load = () => {
    let query = supabase.from('leads').select('*').order('created_at', { ascending: false })
    supabase.from('leads').select('*').order('created_at', { ascending: false }).then(({ data }) => {
      if (data) setLeads(data)
    })
  }

  useEffect(() => { load() }, [])

  const filtered = leads.filter((l) => {
    const matchSearch = !search || l.name?.toLowerCase().includes(search.toLowerCase()) || l.phone?.includes(search) || l.destination?.toLowerCase().includes(search.toLowerCase())
    const matchStatus = statusFilter === 'all' || l.status === statusFilter
    return matchSearch && matchStatus
  })

  const updateStatus = async (id, status) => {
    await supabase.from('leads').update({ status, updated_at: new Date().toISOString() }).eq('id', id)
    setLeads(leads.map((l) => l.id === id ? { ...l, status } : l))
    if (selected?.id === id) setSelected({ ...selected, status })
  }

  const updateNotes = async () => {
    if (!selected) return
    await supabase.from('leads').update({ notes, updated_at: new Date().toISOString() }).eq('id', selected.id)
    setLeads(leads.map((l) => l.id === selected.id ? { ...l, notes } : l))
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this lead?')) return
    await supabase.from('leads').delete().eq('id', id)
    setLeads(leads.filter((l) => l.id !== id))
    setSelected(null)
  }

  const openDetail = (lead) => {
    setSelected(lead)
    setNotes(lead.notes || '')
  }

  return (
    <div className="leads-page">
      <div className="leads-filters">
        <div className="leads-search">
          <Search size={18} />
          <input placeholder="Search by name, phone, destination..." value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="leads-status-filter">
          <option value="all">All Status</option>
          {statusOptions.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      <div className="leads-table-wrap">
        <table className="leads-table">
          <thead>
            <tr>
              <th>Customer</th><th>Phone</th><th>Pickup</th><th>Destination</th>
              <th>Date</th><th>Pax</th><th>Vehicle</th><th>Trip</th><th>Source</th><th>Status</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((l) => (
              <tr key={l.id} onClick={() => openDetail(l)} className="lead-row">
                <td><strong>{l.name}</strong></td>
                <td>{l.phone}</td>
                <td>{l.pickup || '-'}</td>
                <td>{l.destination || '-'}</td>
                <td>{l.travel_date || '-'}</td>
                <td>{l.passengers || '-'}</td>
                <td>{l.vehicle_type || '-'}</td>
                <td>{l.trip_type || '-'}</td>
                <td>{sourceLabels[l.source] || l.source}</td>
                <td>
                  <select
                    value={l.status}
                    onClick={(e) => e.stopPropagation()}
                    onChange={(e) => { e.stopPropagation(); updateStatus(l.id, e.target.value) }}
                    className="status-select"
                    style={{ background: statusColors[l.status] }}
                  >
                    {statusOptions.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </td>
                <td>
                  <button onClick={(e) => { e.stopPropagation(); handleDelete(l.id) }} className="icon-btn danger">
                    <Trash2 size={15} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && <p className="empty-text">No leads found.</p>}
      </div>

      {selected && (
        <div className="lead-detail-overlay" onClick={() => setSelected(null)}>
          <div className="lead-detail" onClick={(e) => e.stopPropagation()}>
            <div className="lead-detail-header">
              <h3>{selected.name}</h3>
              <button onClick={() => setSelected(null)}><X size={20} /></button>
            </div>
            <div className="lead-detail-body">
              <div className="lead-detail-grid">
                <div><span>Phone</span><b>{selected.phone}</b></div>
                <div><span>Pickup</span><b>{selected.pickup || '-'}</b></div>
                <div><span>Destination</span><b>{selected.destination || '-'}</b></div>
                <div><span>Travel Date</span><b>{selected.travel_date || '-'}</b></div>
                <div><span>Passengers</span><b>{selected.passengers || '-'}</b></div>
                <div><span>Vehicle</span><b>{selected.vehicle_type || '-'}</b></div>
                <div><span>Trip Type</span><b>{selected.trip_type || '-'}</b></div>
                <div><span>Source</span><b>{sourceLabels[selected.source] || selected.source}</b></div>
                <div><span>Status</span>
                  <select value={selected.status} onChange={(e) => updateStatus(selected.id, e.target.value)} className="status-select" style={{ background: statusColors[selected.status] }}>
                    {statusOptions.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div><span>Created</span><b>{new Date(selected.created_at).toLocaleString('en-IN')}</b></div>
              </div>
              <div className="lead-notes">
                <label>Notes</label>
                <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={4} placeholder="Add notes about this lead..." />
                <button className="btn btn-navy btn-sm" onClick={updateNotes}>Save Notes</button>
              </div>
              <div className="lead-detail-actions">
                <a href={`tel:${selected.phone}`} className="btn btn-navy btn-sm"><Phone size={16} /> Call Customer</a>
                <button className="btn btn-outline btn-sm danger-btn" onClick={() => handleDelete(selected.id)}><Trash2 size={16} /> Delete</button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .leads-filters { display: flex; gap: 12px; margin-bottom: 20px; flex-wrap: wrap; }
        .leads-search {
          flex: 1; min-width: 200px;
          display: flex; align-items: center; gap: 8px;
          padding: 0 14px;
          border: 2px solid var(--gray-200);
          border-radius: var(--radius-md);
          background: var(--white);
        }
        .leads-search svg { color: var(--gray-400); }
        .leads-search input { flex: 1; padding: 12px 0; border: none; outline: none; font-size: 0.9rem; }
        .leads-status-filter {
          padding: 12px 14px;
          border: 2px solid var(--gray-200);
          border-radius: var(--radius-md);
          font-size: 0.9rem;
          background: var(--white);
          cursor: pointer;
        }
        .leads-table-wrap {
          background: var(--white);
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-sm);
          overflow: auto;
        }
        .leads-table { width: 100%; border-collapse: collapse; min-width: 1000px; }
        .leads-table th {
          text-align: left;
          padding: 12px 14px;
          font-size: 0.72rem;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          color: var(--gray-400);
          border-bottom: 2px solid var(--gray-100);
          background: var(--gray-50);
        }
        .leads-table td {
          padding: 12px 14px;
          font-size: 0.85rem;
          color: var(--gray-700);
          border-bottom: 1px solid var(--gray-100);
        }
        .lead-row { cursor: pointer; transition: background 0.15s; }
        .lead-row:hover { background: var(--gray-50); }
        .status-select {
          padding: 4px 10px;
          border-radius: 12px;
          font-size: 0.72rem;
          font-weight: 600;
          color: var(--white);
          border: none;
          cursor: pointer;
          text-transform: capitalize;
        }
        .status-select option { color: var(--navy-900); }
        .icon-btn { background: none; border: none; cursor: pointer; padding: 6px; border-radius: 6px; transition: all 0.2s; }
        .icon-btn.danger { color: var(--gray-400); }
        .icon-btn.danger:hover { color: var(--red-500); background: rgba(239,68,68,0.1); }
        .empty-text { color: var(--gray-400); font-size: 0.9rem; padding: 30px; text-align: center; }
        .lead-detail-overlay {
          position: fixed; top: 0; left: 0; right: 0; bottom: 0;
          background: rgba(0,0,0,0.5);
          z-index: 200;
          display: flex; align-items: center; justify-content: center;
          padding: 20px;
        }
        .lead-detail {
          background: var(--white);
          border-radius: var(--radius-lg);
          max-width: 600px;
          width: 100%;
          max-height: 90vh;
          overflow-y: auto;
        }
        .lead-detail-header {
          padding: 20px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid var(--gray-100);
        }
        .lead-detail-header h3 { color: var(--navy-900); }
        .lead-detail-header button { background: none; border: none; cursor: pointer; color: var(--gray-400); }
        .lead-detail-body { padding: 20px; }
        .lead-detail-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 20px; }
        .lead-detail-grid > div { display: flex; flex-direction: column; gap: 2px; }
        .lead-detail-grid span { font-size: 0.75rem; color: var(--gray-400); text-transform: uppercase; letter-spacing: 0.5px; }
        .lead-detail-grid b { font-size: 0.9rem; color: var(--navy-900); font-weight: 600; }
        .lead-notes { margin-bottom: 20px; }
        .lead-notes label { display: block; font-size: 0.8rem; font-weight: 600; color: var(--navy-900); margin-bottom: 6px; }
        .lead-notes textarea {
          width: 100%;
          padding: 12px;
          border: 2px solid var(--gray-200);
          border-radius: var(--radius-md);
          font-size: 0.9rem;
          font-family: var(--font-body);
          resize: vertical;
          margin-bottom: 10px;
        }
        .lead-detail-actions { display: flex; gap: 10px; }
        .danger-btn { color: var(--red-500); border-color: var(--red-500); }
        .danger-btn:hover { background: var(--red-500); color: var(--white); }
        @media (max-width: 600px) {
          .lead-detail-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  )
}
