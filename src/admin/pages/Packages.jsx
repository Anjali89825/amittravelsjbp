import { useState, useEffect } from 'react'
import { supabase } from '../../lib/supabase'
import { Plus, Pencil, Trash2, X, Save } from 'lucide-react'
import { AdminCRUDStyles } from './Fleet'

const empty = { title: '', destination: '', image_url: '', description: '', vehicle_options: [], published: true, sort_order: 0 }

export default function Packages() {
  const [items, setItems] = useState([])
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(empty)
  const [vInput, setVInput] = useState('')
  const [saving, setSaving] = useState(false)

  const load = () => {
    supabase.from('packages').select('*').order('sort_order').then(({ data }) => data && setItems(data))
  }
  useEffect(() => { load() }, [])

  const handleNew = () => { setForm(empty); setEditing('new') }
  const handleEdit = (item) => { setForm({ ...item, vehicle_options: item.vehicle_options || [] }); setEditing(item.id) }
  const handleCancel = () => { setEditing(null); setForm(empty); setVInput('') }

  const handleSave = async () => {
    setSaving(true)
    const payload = { ...form, sort_order: form.sort_order || 0 }
    if (editing === 'new') await supabase.from('packages').insert(payload)
    else await supabase.from('packages').update(payload).eq('id', editing)
    setSaving(false)
    handleCancel()
    load()
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this package?')) return
    await supabase.from('packages').delete().eq('id', id)
    load()
  }

  const addVehicle = () => {
    if (vInput.trim()) { setForm({ ...form, vehicle_options: [...form.vehicle_options, vInput.trim()] }); setVInput('') }
  }

  return (
    <div className="crud-page">
      <div className="crud-header">
        <p className="crud-count">{items.length} packages</p>
        <button className="btn btn-gold btn-sm" onClick={handleNew}><Plus size={16} /> Add Package</button>
      </div>

      <div className="crud-grid">
        {items.map((item) => (
          <div className="crud-card" key={item.id}>
            <div className="crud-card-image">
              {item.image_url && <img src={item.image_url} alt={item.title} />}
              <span className={`avail-badge ${item.published ? 'on' : 'off'}`}>{item.published ? 'Published' : 'Draft'}</span>
            </div>
            <div className="crud-card-body">
              <h4>{item.title}</h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--gray-500)', marginBottom: '8px' }}>{item.description}</p>
              <div className="crud-features">
                {item.vehicle_options?.map((v) => <span key={v} className="crud-tag">{v}</span>)}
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
              <h3>{editing === 'new' ? 'Add Package' : 'Edit Package'}</h3>
              <button onClick={handleCancel}><X size={20} /></button>
            </div>
            <div className="crud-modal-body">
              <div className="crud-form-grid">
                <label>Title<input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></label>
                <label>Destination<input value={form.destination} onChange={(e) => setForm({ ...form, destination: e.target.value })} /></label>
              </div>
              <label className="crud-form-full">Image URL<input value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} placeholder="https://..." /></label>
              <label className="crud-form-full">Description<textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={2} style={{ padding: '10px 12px', border: '2px solid var(--gray-200)', borderRadius: '8px', fontSize: '0.9rem', resize: 'vertical' }} /></label>
              <div className="crud-features-editor">
                <label>Vehicle Options</label>
                <div className="feature-input-row">
                  <input value={vInput} onChange={(e) => setVInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addVehicle())} placeholder="e.g. Sedan, Urbania" />
                  <button type="button" className="btn btn-navy btn-sm" onClick={addVehicle}><Plus size={14} /> Add</button>
                </div>
                <div className="feature-chips">
                  {form.vehicle_options.map((v, i) => (
                    <span key={i} className="feature-chip">{v} <button onClick={() => setForm({ ...form, vehicle_options: form.vehicle_options.filter((_, idx) => idx !== i) })}><X size={12} /></button></span>
                  ))}
                </div>
              </div>
              <div className="crud-form-grid">
                <label>Sort Order<input type="number" value={form.sort_order} onChange={(e) => setForm({ ...form, sort_order: parseInt(e.target.value) || 0 })} /></label>
                <label className="crud-checkbox"><input type="checkbox" checked={form.published} onChange={(e) => setForm({ ...form, published: e.target.checked })} /> Published</label>
              </div>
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
