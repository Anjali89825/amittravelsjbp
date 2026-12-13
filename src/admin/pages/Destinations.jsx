import { useState, useEffect } from 'react'
import { supabase } from '../../lib/supabase'
import { Plus, Pencil, Trash2, X, Save } from 'lucide-react'
import { AdminCRUDStyles } from './Fleet'

const empty = { name: '', type: 'outstation', image_url: '', description: '', travel_info: '', vehicles: [], seo_title: '', seo_description: '', sort_order: 0 }

export default function Destinations() {
  const [items, setItems] = useState([])
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(empty)
  const [vehicleInput, setVehicleInput] = useState('')
  const [saving, setSaving] = useState(false)

  const load = () => {
    supabase.from('destinations').select('*').order('sort_order').then(({ data }) => data && setItems(data))
  }
  useEffect(() => { load() }, [])

  const handleNew = () => { setForm(empty); setEditing('new') }
  const handleEdit = (item) => { setForm({ ...item, vehicles: item.vehicles || [] }); setEditing(item.id) }
  const handleCancel = () => { setEditing(null); setForm(empty); setVehicleInput('') }

  const handleSave = async () => {
    setSaving(true)
    const payload = { ...form, sort_order: form.sort_order || 0 }
    if (editing === 'new') await supabase.from('destinations').insert(payload)
    else await supabase.from('destinations').update(payload).eq('id', editing)
    setSaving(false)
    handleCancel()
    load()
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this destination?')) return
    await supabase.from('destinations').delete().eq('id', id)
    load()
  }

  const addVehicle = () => {
    if (vehicleInput.trim()) {
      setForm({ ...form, vehicles: [...form.vehicles, vehicleInput.trim()] })
      setVehicleInput('')
    }
  }

  return (
    <div className="crud-page">
      <div className="crud-header">
        <p className="crud-count">{items.length} destinations</p>
        <button className="btn btn-gold btn-sm" onClick={handleNew}><Plus size={16} /> Add Destination</button>
      </div>

      <div className="crud-grid">
        {items.map((item) => (
          <div className="crud-card" key={item.id}>
            <div className="crud-card-image">
              {item.image_url && <img src={item.image_url} alt={item.name} />}
              <span className="avail-badge on" style={{ background: item.type === 'spiritual' ? 'var(--gold-600)' : 'var(--blue-500)' }}>{item.type}</span>
            </div>
            <div className="crud-card-body">
              <h4>{item.name}</h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--gray-500)', marginBottom: '8px' }}>{item.description}</p>
              <div className="crud-features">
                {item.vehicles?.map((v) => <span key={v} className="crud-tag">{v}</span>)}
              </div>
              <div className="crud-card-actions">
                <button onClick={() => handleEdit(item)} className="icon-btn edit"><Pencil size={15} /></button>
                <button onClick={() => handleDelete(item.id)} className="icon-btn danger"><Trash2 size={15} /></button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <div className="crud-modal-overlay" onClick={handleCancel}>
          <div className="crud-modal" onClick={(e) => e.stopPropagation()}>
            <div className="crud-modal-header">
              <h3>{editing === 'new' ? 'Add Destination' : 'Edit Destination'}</h3>
              <button onClick={handleCancel}><X size={20} /></button>
            </div>
            <div className="crud-modal-body">
              <div className="crud-form-grid">
                <label>Name<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
                <label>Type
                  <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                    <option value="outstation">Outstation</option>
                    <option value="spiritual">Spiritual</option>
                  </select>
                </label>
              </div>
              <label className="crud-form-full">Image URL<input value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} placeholder="https://..." /></label>
              <label className="crud-form-full">Description<textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={2} style={{ padding: '10px 12px', border: '2px solid var(--gray-200)', borderRadius: '8px', fontSize: '0.9rem', resize: 'vertical' }} /></label>
              <label className="crud-form-full">Travel Info<textarea value={form.travel_info} onChange={(e) => setForm({ ...form, travel_info: e.target.value })} rows={2} style={{ padding: '10px 12px', border: '2px solid var(--gray-200)', borderRadius: '8px', fontSize: '0.9rem', resize: 'vertical' }} /></label>
              <div className="crud-features-editor">
                <label>Available Vehicles</label>
                <div className="feature-input-row">
                  <input value={vehicleInput} onChange={(e) => setVehicleInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addVehicle())} placeholder="e.g. Sedan, MPV" />
                  <button type="button" className="btn btn-navy btn-sm" onClick={addVehicle}><Plus size={14} /> Add</button>
                </div>
                <div className="feature-chips">
                  {form.vehicles.map((v, i) => (
                    <span key={i} className="feature-chip">{v} <button onClick={() => setForm({ ...form, vehicles: form.vehicles.filter((_, idx) => idx !== i) })}><X size={12} /></button></span>
                  ))}
                </div>
              </div>
              <div className="crud-form-grid">
                <label>SEO Title<input value={form.seo_title} onChange={(e) => setForm({ ...form, seo_title: e.target.value })} /></label>
                <label>SEO Description<input value={form.seo_description} onChange={(e) => setForm({ ...form, seo_description: e.target.value })} /></label>
              </div>
              <label className="crud-form-full">Sort Order<input type="number" value={form.sort_order} onChange={(e) => setForm({ ...form, sort_order: parseInt(e.target.value) || 0 })} /></label>
            </div>
            <div className="crud-modal-footer">
              <button className="btn btn-outline btn-sm" onClick={handleCancel}>Cancel</button>
              <button className="btn btn-gold btn-sm" onClick={handleSave} disabled={saving}><Save size={16} /> {saving ? 'Saving...' : 'Save'}</button>
            </div>
          </div>
        </div>
      )}

      <AdminCRUDStyles />
    </div>
  )
}
