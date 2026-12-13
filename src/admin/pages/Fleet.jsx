import { useState, useEffect } from 'react'
import { supabase } from '../../lib/supabase'
import { Plus, Pencil, Trash2, X, Save } from 'lucide-react'

const emptyVehicle = { name: '', category: '', seats: '', image_url: '', features: [], available: true, sort_order: 0 }
const vehicleTypes = ['Sedan', 'MPV', 'Premium MPV', 'Mini Bus', 'Premium Van']

export default function Fleet() {
  const [items, setItems] = useState([])
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(emptyVehicle)
  const [featureInput, setFeatureInput] = useState('')
  const [saving, setSaving] = useState(false)

  const load = () => {
    supabase.from('fleet').select('*').order('sort_order').then(({ data }) => data && setItems(data))
  }
  useEffect(() => { load() }, [])

  const handleNew = () => { setForm(emptyVehicle); setEditing('new') }
  const handleEdit = (item) => { setForm({ ...item, features: item.features || [] }); setEditing(item.id) }
  const handleCancel = () => { setEditing(null); setForm(emptyVehicle); setFeatureInput('') }

  const handleSave = async () => {
    setSaving(true)
    const payload = { ...form, sort_order: form.sort_order || 0 }
    if (editing === 'new') {
      await supabase.from('fleet').insert(payload)
    } else {
      await supabase.from('fleet').update(payload).eq('id', editing)
    }
    setSaving(false)
    handleCancel()
    load()
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this vehicle?')) return
    await supabase.from('fleet').delete().eq('id', id)
    load()
  }

  const addFeature = () => {
    if (featureInput.trim()) {
      setForm({ ...form, features: [...form.features, featureInput.trim()] })
      setFeatureInput('')
    }
  }
  const removeFeature = (idx) => setForm({ ...form, features: form.features.filter((_, i) => i !== idx) })

  return (
    <div className="crud-page">
      <div className="crud-header">
        <p className="crud-count">{items.length} vehicles</p>
        <button className="btn btn-gold btn-sm" onClick={handleNew}><Plus size={16} /> Add Vehicle</button>
      </div>

      <div className="crud-grid">
        {items.map((item) => (
          <div className="crud-card" key={item.id}>
            <div className="crud-card-image">
              {item.image_url && <img src={item.image_url} alt={item.name} />}
              <span className={`avail-badge ${item.available ? 'on' : 'off'}`}>{item.available ? 'Available' : 'Unavailable'}</span>
            </div>
            <div className="crud-card-body">
              <div className="crud-card-cat">{item.category} · {item.seats}</div>
              <h4>{item.name}</h4>
              <div className="crud-features">
                {item.features?.slice(0, 4).map((f) => <span key={f} className="crud-tag">{f}</span>)}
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
              <h3>{editing === 'new' ? 'Add Vehicle' : 'Edit Vehicle'}</h3>
              <button onClick={handleCancel}><X size={20} /></button>
            </div>
            <div className="crud-modal-body">
              <div className="crud-form-grid">
                <label>Name<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
                <label>Category
                  <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                    <option value="">Select</option>
                    {vehicleTypes.map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                </label>
                <label>Seats<input value={form.seats} onChange={(e) => setForm({ ...form, seats: e.target.value })} placeholder="e.g. 4+1 Seats" /></label>
                <label>Sort Order<input type="number" value={form.sort_order} onChange={(e) => setForm({ ...form, sort_order: parseInt(e.target.value) || 0 })} /></label>
              </div>
              <label className="crud-form-full">
                Image URL
                <input value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} placeholder="https://..." />
              </label>
              <div className="crud-features-editor">
                <label>Features</label>
                <div className="feature-input-row">
                  <input value={featureInput} onChange={(e) => setFeatureInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addFeature())} placeholder="Add feature and press Enter" />
                  <button type="button" className="btn btn-navy btn-sm" onClick={addFeature}><Plus size={14} /> Add</button>
                </div>
                <div className="feature-chips">
                  {form.features.map((f, i) => (
                    <span key={i} className="feature-chip">{f} <button onClick={() => removeFeature(i)}><X size={12} /></button></span>
                  ))}
                </div>
              </div>
              <label className="crud-checkbox">
                <input type="checkbox" checked={form.available} onChange={(e) => setForm({ ...form, available: e.target.checked })} /> Available
              </label>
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

export function AdminCRUDStyles() {
  return (
    <style>{`
      .crud-page { }
      .crud-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
      .crud-count { color: var(--gray-500); font-size: 0.9rem; }
      .crud-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 20px; }
      .crud-card { background: var(--white); border-radius: var(--radius-md); overflow: hidden; box-shadow: var(--shadow-sm); transition: all 0.2s; }
      .crud-card:hover { box-shadow: var(--shadow-md); }
      .crud-card-image { position: relative; height: 160px; overflow: hidden; }
      .crud-card-image img { width: 100%; height: 100%; object-fit: cover; }
      .avail-badge {
        position: absolute; top: 8px; right: 8px;
        padding: 3px 10px; border-radius: 12px;
        font-size: 0.68rem; font-weight: 700;
        color: var(--white);
      }
      .avail-badge.on { background: var(--green-500); }
      .avail-badge.off { background: var(--red-500); }
      .crud-card-body { padding: 16px; }
      .crud-card-cat { font-size: 0.72rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; color: var(--gold-600); }
      .crud-card-body h4 { margin: 4px 0 10px; color: var(--navy-900); }
      .crud-features { display: flex; flex-wrap: wrap; gap: 4px; margin-bottom: 12px; }
      .crud-tag { background: var(--gray-100); color: var(--gray-600); padding: 3px 8px; border-radius: 4px; font-size: 0.7rem; }
      .crud-card-actions { display: flex; gap: 8px; }
      .icon-btn { background: var(--gray-100); border: none; cursor: pointer; padding: 8px; border-radius: 8px; transition: all 0.2s; color: var(--gray-600); }
      .icon-btn.edit:hover { background: var(--blue-500); color: var(--white); }
      .icon-btn.danger:hover { background: var(--red-500); color: var(--white); }
      .crud-modal-overlay { position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.5); z-index: 200; display: flex; align-items: center; justify-content: center; padding: 20px; }
      .crud-modal { background: var(--white); border-radius: var(--radius-lg); max-width: 600px; width: 100%; max-height: 90vh; overflow-y: auto; }
      .crud-modal-header { padding: 20px; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid var(--gray-100); }
      .crud-modal-header h3 { color: var(--navy-900); }
      .crud-modal-header button { background: none; border: none; cursor: pointer; color: var(--gray-400); }
      .crud-modal-body { padding: 20px; display: flex; flex-direction: column; gap: 14px; }
      .crud-form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
      .crud-form-grid label, .crud-form-full { display: flex; flex-direction: column; gap: 4px; font-size: 0.8rem; font-weight: 600; color: var(--navy-900); }
      .crud-form-full { margin-bottom: 0; }
      .crud-form-grid input, .crud-form-grid select, .crud-form-full input {
        padding: 10px 12px; border: 2px solid var(--gray-200); border-radius: 8px; font-size: 0.9rem; outline: none;
      }
      .crud-form-grid input:focus, .crud-form-grid select:focus, .crud-form-full input:focus { border-color: var(--gold-500); }
      .crud-features-editor { display: flex; flex-direction: column; gap: 8px; }
      .feature-input-row { display: flex; gap: 8px; }
      .feature-input-row input { flex: 1; padding: 10px 12px; border: 2px solid var(--gray-200); border-radius: 8px; font-size: 0.85rem; outline: none; }
      .feature-chips { display: flex; flex-wrap: wrap; gap: 6px; }
      .feature-chip { display: flex; align-items: center; gap: 4px; background: var(--gray-100); padding: 5px 10px; border-radius: 16px; font-size: 0.78rem; }
      .feature-chip button { background: none; border: none; cursor: pointer; color: var(--gray-400); padding: 0; }
      .feature-chip button:hover { color: var(--red-500); }
      .crud-checkbox { display: flex; align-items: center; gap: 8px; font-size: 0.9rem; font-weight: 600; color: var(--navy-900); }
      .crud-checkbox input { width: 18px; height: 18px; }
      .crud-modal-footer { padding: 16px 20px; display: flex; justify-content: flex-end; gap: 10px; border-top: 1px solid var(--gray-100); }
      @media (max-width: 600px) { .crud-form-grid { grid-template-columns: 1fr; } }
    `}</style>
  )
}
