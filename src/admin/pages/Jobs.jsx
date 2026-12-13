import { useEffect, useState } from 'react'
import { BriefcaseBusiness, Plus, Pencil, Trash2, X, Save, ExternalLink } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import { AdminCRUDStyles } from './Fleet'

const emptyJob = {
  title: '', company_name: 'Amit Travels', location: '', job_type: 'Full-time', salary: '',
  description: '', requirements: '', application_link: '', published: false,
}

const jobTypes = ['Full-time', 'Part-time', 'Contract', 'Internship']

export default function Jobs() {
  const [items, setItems] = useState([])
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(emptyJob)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const load = async () => {
    const { data, error: loadError } = await supabase.from('jobs').select('*').order('created_at', { ascending: false })
    if (loadError) setError('Could not load jobs right now.')
    else setItems(data || [])
  }

  useEffect(() => { load() }, [])

  const updateForm = (field, value) => setForm((current) => ({ ...current, [field]: value }))
  const handleNew = () => { setForm(emptyJob); setEditing('new'); setError(''); setMessage('') }
  const handleEdit = (item) => { setForm({ ...emptyJob, ...item }); setEditing(item.id); setError(''); setMessage('') }
  const handleCancel = () => { setEditing(null); setForm(emptyJob) }

  const handleSave = async () => {
    if (!form.title.trim() || !form.location.trim() || !form.description.trim()) {
      setError('Add a title, location, and description before saving.')
      return
    }

    setSaving(true)
    setError('')
    const payload = {
      title: form.title.trim(), company_name: form.company_name.trim() || 'Amit Travels',
      location: form.location.trim(), job_type: form.job_type, salary: form.salary.trim() || null,
      description: form.description.trim(), requirements: form.requirements.trim() || null,
      application_link: form.application_link.trim() || null, published: form.published,
      updated_at: new Date().toISOString(),
    }
    const result = editing === 'new'
      ? await supabase.from('jobs').insert(payload)
      : await supabase.from('jobs').update(payload).eq('id', editing)

    setSaving(false)
    if (result.error) {
      setError('Could not save this job. Please try again.')
      return
    }
    handleCancel()
    setMessage(editing === 'new' ? 'Job saved successfully.' : 'Job updated successfully.')
    load()
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this job listing?')) return
    const { error: deleteError } = await supabase.from('jobs').delete().eq('id', id)
    if (deleteError) setError('Could not delete this job.')
    else { setMessage('Job deleted successfully.'); load() }
  }

  const togglePublished = async (item) => {
    const { error: updateError } = await supabase.from('jobs').update({ published: !item.published, updated_at: new Date().toISOString() }).eq('id', item.id)
    if (updateError) setError('Could not update the publication status.')
    else { setMessage(item.published ? 'Job unpublished.' : 'Job published.'); load() }
  }

  return (
    <div className="crud-page">
      <div className="crud-header">
        <p className="crud-count">{items.length} job listings</p>
        <button className="btn btn-gold btn-sm" onClick={handleNew}><Plus size={16} /> Add Job</button>
      </div>
      {message && <p className="crud-success" role="status">{message}</p>}
      {error && <p className="crud-error" role="alert">{error}</p>}

      <div className="jobs-admin-list">
        {items.map((item) => (
          <article className="job-admin-card" key={item.id}>
            <div className="job-admin-icon"><BriefcaseBusiness size={22} /></div>
            <div className="job-admin-info">
              <div className="job-admin-title-row"><h3>{item.title}</h3><span className={`avail-badge ${item.published ? 'on' : 'off'}`}>{item.published ? 'Published' : 'Draft'}</span></div>
              <p>{item.company_name} · {item.location} · {item.job_type}</p>
              {item.salary && <span className="crud-tag">{item.salary}</span>}
            </div>
            <div className="job-admin-actions">
              <button className="btn btn-outline btn-sm" onClick={() => togglePublished(item)}>{item.published ? 'Unpublish' : 'Publish'}</button>
              {item.application_link && <a className="icon-btn" href={item.application_link} target="_blank" rel="noreferrer" aria-label="Open application link"><ExternalLink size={15} /></a>}
              <button onClick={() => handleEdit(item)} className="icon-btn edit" aria-label="Edit job"><Pencil size={15} /></button>
              <button onClick={() => handleDelete(item.id)} className="icon-btn danger" aria-label="Delete job"><Trash2 size={15} /></button>
            </div>
          </article>
        ))}
        {items.length === 0 && <p className="empty-text">No jobs yet. Create your first listing.</p>}
      </div>

      {editing && (
        <div className="crud-modal-overlay" onClick={handleCancel}>
          <div className="crud-modal" onClick={(event) => event.stopPropagation()}>
            <div className="crud-modal-header"><h3>{editing === 'new' ? 'Add Job' : 'Edit Job'}</h3><button onClick={handleCancel} aria-label="Close"><X size={20} /></button></div>
            <div className="crud-modal-body">
              <div className="crud-form-grid">
                <label>Job Title<input value={form.title} onChange={(event) => updateForm('title', event.target.value)} required /></label>
                <label>Company Name<input value={form.company_name} onChange={(event) => updateForm('company_name', event.target.value)} required /></label>
                <label>Location<input value={form.location} onChange={(event) => updateForm('location', event.target.value)} placeholder="Jabalpur, Madhya Pradesh" required /></label>
                <label>Job Type<select value={form.job_type} onChange={(event) => updateForm('job_type', event.target.value)}>{jobTypes.map((type) => <option key={type}>{type}</option>)}</select></label>
                <label>Salary<input value={form.salary || ''} onChange={(event) => updateForm('salary', event.target.value)} placeholder="₹15,000 - ₹25,000 per month" /></label>
                <label>Application Link<input type="url" value={form.application_link || ''} onChange={(event) => updateForm('application_link', event.target.value)} placeholder="https://..." /></label>
              </div>
              <label className="crud-form-full">Description<textarea value={form.description} onChange={(event) => updateForm('description', event.target.value)} rows={5} required /></label>
              <label className="crud-form-full">Requirements<textarea value={form.requirements || ''} onChange={(event) => updateForm('requirements', event.target.value)} rows={4} placeholder="One requirement per line" /></label>
              <label className="crud-checkbox"><input type="checkbox" checked={form.published} onChange={(event) => updateForm('published', event.target.checked)} /> Published on website</label>
            </div>
            <div className="crud-modal-footer"><button className="btn btn-outline btn-sm" onClick={handleCancel}>Cancel</button><button className="btn btn-gold btn-sm" onClick={handleSave} disabled={saving}><Save size={16} /> {saving ? 'Saving...' : 'Save Job'}</button></div>
          </div>
        </div>
      )}

      <AdminCRUDStyles />
      <style>{`
        .jobs-admin-list { display: flex; flex-direction: column; gap: 12px; }
        .job-admin-card { display: flex; align-items: center; gap: 16px; padding: 16px; background: var(--white); border-radius: var(--radius-md); box-shadow: var(--shadow-sm); }
        .job-admin-icon { width: 48px; height: 48px; border-radius: 12px; display: flex; align-items: center; justify-content: center; background: var(--navy-800); color: var(--gold-500); flex-shrink: 0; }
        .job-admin-info { flex: 1; min-width: 0; }
        .job-admin-title-row { display: flex; align-items: center; gap: 10px; }
        .job-admin-title-row h3 { font-size: 1rem; color: var(--navy-900); }
        .job-admin-info p { color: var(--gray-500); font-size: 0.85rem; margin: 4px 0 8px; }
        .job-admin-actions { display: flex; align-items: center; gap: 8px; flex-shrink: 0; }
        .crud-success, .crud-error { padding: 10px 14px; border-radius: 8px; margin-bottom: 16px; font-size: 0.85rem; }
        .crud-success { color: var(--green-600); background: rgba(34,197,94,0.1); }
        .crud-error { color: var(--red-500); background: rgba(239,68,68,0.08); }
        .crud-modal-body textarea { width: 100%; padding: 10px 12px; border: 2px solid var(--gray-200); border-radius: 8px; font: inherit; resize: vertical; outline: none; }
        .crud-modal-body textarea:focus { border-color: var(--gold-500); }
        @media (max-width: 700px) { .job-admin-card { align-items: flex-start; flex-wrap: wrap; } .job-admin-actions { width: 100%; padding-left: 64px; } }
      `}</style>
    </div>
  )
}
