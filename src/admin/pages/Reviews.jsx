import { useState, useEffect } from 'react'
import { supabase } from '../../lib/supabase'
import { Plus, Pencil, Trash2, X, Save, Star } from 'lucide-react'
import { AdminCRUDStyles } from './Fleet'

const empty = { author_name: '', rating: 5, content: '', featured: false, sort_order: 0 }

export default function Reviews() {
  const [items, setItems] = useState([])
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(empty)
  const [saving, setSaving] = useState(false)

  const load = () => {
    supabase.from('reviews').select('*').order('sort_order').then(({ data }) => data && setItems(data))
  }
  useEffect(() => { load() }, [])

  const handleNew = () => { setForm(empty); setEditing('new') }
  const handleEdit = (item) => { setForm(item); setEditing(item.id) }
  const handleCancel = () => { setEditing(null); setForm(empty) }

  const handleSave = async () => {
    setSaving(true)
    if (editing === 'new') await supabase.from('reviews').insert(form)
    else await supabase.from('reviews').update(form).eq('id', editing)
    setSaving(false)
    handleCancel()
    load()
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this review?')) return
    await supabase.from('reviews').delete().eq('id', id)
    load()
  }

  const toggleFeatured = async (item) => {
    await supabase.from('reviews').update({ featured: !item.featured }).eq('id', item.id)
    load()
  }

  return (
    <div className="crud-page">
      <div className="crud-header">
        <p className="crud-count">{items.length} reviews</p>
        <button className="btn btn-gold btn-sm" onClick={handleNew}><Plus size={16} /> Add Review</button>
      </div>

      <div className="crud-grid">
        {items.map((item) => (
          <div className="crud-card" key={item.id}>
            <div className="crud-card-body">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                <div>
                  <div style={{ display: 'flex', gap: '2px', marginBottom: '4px' }}>
                    {[...Array(item.rating)].map((_, i) => <Star key={i} size={14} style={{ color: 'var(--gold-500)', fill: 'var(--gold-500)' }} />)}
                  </div>
                  <h4>{item.author_name}</h4>
                </div>
                <button onClick={() => toggleFeatured(item)} className="icon-btn" style={{ background: item.featured ? 'rgba(245,179,1,0.15)' : 'var(--gray-100)', color: item.featured ? 'var(--gold-600)' : 'var(--gray-400)' }}>
                  <Star size={16} style={item.featured ? { fill: 'var(--gold-500)' } : {}} />
                </button>
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--gray-600)', fontStyle: 'italic', marginBottom: '12px' }}>"{item.content}"</p>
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
              <h3>{editing === 'new' ? 'Add Review' : 'Edit Review'}</h3>
              <button onClick={handleCancel}><X size={20} /></button>
            </div>
            <div className="crud-modal-body">
              <div className="crud-form-grid">
                <label>Author Name<input value={form.author_name} onChange={(e) => setForm({ ...form, author_name: e.target.value })} /></label>
                <label>Rating
                  <select value={form.rating} onChange={(e) => setForm({ ...form, rating: parseInt(e.target.value) })}>
                    {[5, 4, 3, 2, 1].map((r) => <option key={r} value={r}>{r} Stars</option>)}
                  </select>
                </label>
              </div>
              <label className="crud-form-full">Review Content<textarea value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} rows={3} style={{ padding: '10px 12px', border: '2px solid var(--gray-200)', borderRadius: '8px', fontSize: '0.9rem', resize: 'vertical' }} /></label>
              <div className="crud-form-grid">
                <label>Sort Order<input type="number" value={form.sort_order} onChange={(e) => setForm({ ...form, sort_order: parseInt(e.target.value) || 0 })} /></label>
                <label className="crud-checkbox"><input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} /> Featured</label>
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
