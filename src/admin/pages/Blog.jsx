import { useEffect, useMemo, useState } from 'react'
import { Plus, Pencil, Trash2, X, Save, Search, Upload, Image as ImageIcon, Loader2 } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import { AdminCRUDStyles } from './Fleet'

const emptyPost = { title: '', slug: '', excerpt: '', content: '', category: '', tags: [], featured_image: '', seo_title: '', meta_description: '', keywords: '', published: false }
const pageSize = 6

const slugify = (value) => value.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

export default function Blog() {
  const [items, setItems] = useState([])
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(emptyPost)
  const [saving, setSaving] = useState(false)
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('all')
  const [category, setCategory] = useState('all')
  const [page, setPage] = useState(1)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [uploading, setUploading] = useState(false)

  const load = async () => {
    setLoading(true)
    const { data, error: loadError } = await supabase.from('blog_posts').select('*').order('created_at', { ascending: false })
    if (loadError) setError('Could not load blog posts. Please refresh and try again.')
    else setItems(data || [])
    setLoading(false)
  }

  useEffect(() => { load() }, [])

  const categories = useMemo(() => [...new Set(items.map((item) => item.category).filter(Boolean))].sort(), [items])
  const filteredItems = useMemo(() => items.filter((item) => {
    const searchText = `${item.title} ${item.excerpt || ''} ${(item.tags || []).join(' ')}`.toLowerCase()
    return searchText.includes(query.toLowerCase()) && (status === 'all' || (status === 'published' ? item.published : !item.published)) && (category === 'all' || item.category === category)
  }), [items, query, status, category])
  const totalPages = Math.max(1, Math.ceil(filteredItems.length / pageSize))
  const visibleItems = filteredItems.slice((page - 1) * pageSize, page * pageSize)

  useEffect(() => { setPage(1) }, [query, status, category])

  const updateForm = (field, value) => setForm((current) => ({ ...current, [field]: value }))
  const handleNew = () => { setForm(emptyPost); setEditing('new'); setError(''); setMessage('') }
  const handleEdit = (item) => { setForm({ ...emptyPost, ...item, tags: item.tags || [] }); setEditing(item.id); setError(''); setMessage('') }
  const handleCancel = () => { setEditing(null); setForm(emptyPost) }

  const handleImageUpload = async (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    if (file.size > 5 * 1024 * 1024) { setError('Image must be under 5 MB.'); return }
    setUploading(true)
    setError('')
    const ext = file.name.split('.').pop()
    const fileName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`
    const { error: uploadError } = await supabase.storage.from('blog-images').upload(fileName, file, { contentType: file.type, upsert: false })
    setUploading(false)
    if (uploadError) { setError('Could not upload the image. Please try again.'); return }
    const { data: { publicUrl } } = supabase.storage.from('blog-images').getPublicUrl(fileName)
    updateForm('featured_image', publicUrl)
  }

  const handleRemoveImage = () => updateForm('featured_image', '')

  const handleSave = async () => {
    if (!form.title.trim() || !form.content.trim()) {
      setError('A title and blog content are required.')
      return
    }
    setSaving(true)
    setError('')
    const payload = {
      title: form.title.trim(), slug: slugify(form.slug || form.title), excerpt: form.excerpt.trim() || null,
      content: form.content.trim(), category: form.category.trim() || null, tags: form.tags,
      featured_image: form.featured_image.trim() || null, seo_title: form.seo_title.trim() || null,
      meta_description: form.meta_description.trim() || null, keywords: form.keywords.trim() || null,
      published: form.published, updated_at: new Date().toISOString(),
    }
    const result = editing === 'new' ? await supabase.from('blog_posts').insert(payload) : await supabase.from('blog_posts').update(payload).eq('id', editing)
    setSaving(false)
    if (result.error) {
      setError(result.error.code === '23505' ? 'That slug is already in use. Choose a different slug.' : 'Could not save the blog post. Please try again.')
      return
    }
    handleCancel()
    setMessage(editing === 'new' ? 'Blog post created successfully.' : 'Blog post updated successfully.')
    load()
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this blog post?')) return
    const { error: deleteError } = await supabase.from('blog_posts').delete().eq('id', id)
    if (deleteError) setError('Could not delete the blog post.')
    else { setMessage('Blog post deleted successfully.'); load() }
  }

  const togglePublished = async (item) => {
    const { error: updateError } = await supabase.from('blog_posts').update({ published: !item.published, updated_at: new Date().toISOString() }).eq('id', item.id)
    if (updateError) setError('Could not update the publication status.')
    else { setMessage(item.published ? 'Post unpublished.' : 'Post published.'); load() }
  }

  return (
    <div className="crud-page">
      <div className="crud-header"><p className="crud-count">{filteredItems.length} of {items.length} posts</p><button className="btn btn-gold btn-sm" onClick={handleNew}><Plus size={16} /> Add Post</button></div>
      {message && <p className="crud-success" role="status">{message}</p>}
      {error && <p className="crud-error" role="alert">{error}</p>}
      <div className="blog-filters">
        <label className="blog-search"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search title, excerpt, or tags" /></label>
        <select value={status} onChange={(event) => setStatus(event.target.value)}><option value="all">All statuses</option><option value="published">Published</option><option value="draft">Drafts</option></select>
        <select value={category} onChange={(event) => setCategory(event.target.value)}><option value="all">All categories</option>{categories.map((item) => <option key={item}>{item}</option>)}</select>
      </div>
      {loading ? <p className="empty-text">Loading blog posts...</p> : <div className="blog-admin-list">
        {visibleItems.map((item) => <article className="blog-admin-row" key={item.id}>
          <div className="blog-admin-thumb">{item.featured_image && <img src={item.featured_image} alt={item.title} />}</div>
          <div className="blog-admin-info"><div className="blog-admin-title-row"><h4>{item.title}</h4><span className={`avail-badge ${item.published ? 'on' : 'off'}`}>{item.published ? 'Published' : 'Draft'}</span></div><p>{item.excerpt || 'No excerpt'}</p><div className="blog-admin-meta">{item.category && <span className="crud-tag">{item.category}</span>}{(item.tags || []).slice(0, 3).map((tag) => <span className="crud-tag" key={tag}>{tag}</span>)}</div></div>
          <div className="blog-admin-actions"><button className="btn btn-outline btn-sm" onClick={() => togglePublished(item)}>{item.published ? 'Unpublish' : 'Publish'}</button><button onClick={() => handleEdit(item)} className="icon-btn edit" aria-label="Edit post"><Pencil size={15} /></button><button onClick={() => handleDelete(item.id)} className="icon-btn danger" aria-label="Delete post"><Trash2 size={15} /></button></div>
        </article>)}
        {visibleItems.length === 0 && <p className="empty-text">No blog posts match these filters.</p>}
      </div>}
      {totalPages > 1 && <div className="blog-pagination"><button className="btn btn-outline btn-sm" disabled={page === 1} onClick={() => setPage((current) => current - 1)}>Previous</button><span>Page {page} of {totalPages}</span><button className="btn btn-outline btn-sm" disabled={page === totalPages} onClick={() => setPage((current) => current + 1)}>Next</button></div>}

      {editing && <div className="crud-modal-overlay" onClick={handleCancel}><div className="crud-modal" onClick={(event) => event.stopPropagation()}><div className="crud-modal-header"><h3>{editing === 'new' ? 'Add Blog Post' : 'Edit Blog Post'}</h3><button onClick={handleCancel} aria-label="Close"><X size={20} /></button></div><div className="crud-modal-body">
        <div className="crud-form-grid"><label>Title<input value={form.title} onChange={(event) => updateForm('title', event.target.value)} required /></label><label>Slug<input value={form.slug} onChange={(event) => updateForm('slug', event.target.value)} placeholder="Generated from title" /></label><label>Category<input value={form.category} onChange={(event) => updateForm('category', event.target.value)} /></label><label>Tags<input value={form.tags.join(', ')} onChange={(event) => updateForm('tags', event.target.value.split(',').map((tag) => tag.trim()).filter(Boolean))} placeholder="travel, Jabalpur, taxi" /></label></div>
        <div className="crud-form-full blog-image-upload"><span className="blog-image-label">Featured Image</span><div className="blog-image-area">{form.featured_image ? <div className="blog-image-preview"><img src={form.featured_image} alt="Featured preview" /><button type="button" className="blog-image-remove" onClick={handleRemoveImage} aria-label="Remove image"><X size={16} /></button></div> : <label className="blog-image-dropzone"><input type="file" accept="image/*" onChange={handleImageUpload} hidden />{uploading ? <><Loader2 size={22} className="spin" /> <span>Uploading...</span></> : <><ImageIcon size={22} /> <span>Click to upload an image</span></>}</label>}</div></div>
        <label className="crud-form-full">Excerpt<textarea value={form.excerpt || ''} onChange={(event) => updateForm('excerpt', event.target.value)} rows={2} /></label><label className="crud-form-full">Blog Content<textarea value={form.content} onChange={(event) => updateForm('content', event.target.value)} rows={8} required /></label>
        <div className="crud-form-grid"><label>SEO Title<input value={form.seo_title || ''} onChange={(event) => updateForm('seo_title', event.target.value)} /></label><label>Keywords<input value={form.keywords || ''} onChange={(event) => updateForm('keywords', event.target.value)} placeholder="taxi, travel, Jabalpur" /></label></div><label className="crud-form-full">Meta Description<input value={form.meta_description || ''} onChange={(event) => updateForm('meta_description', event.target.value)} /></label><label className="crud-checkbox"><input type="checkbox" checked={form.published} onChange={(event) => updateForm('published', event.target.checked)} /> Published on website</label>
      </div><div className="crud-modal-footer"><button className="btn btn-outline btn-sm" onClick={handleCancel}>Cancel</button><button className="btn btn-gold btn-sm" onClick={handleSave} disabled={saving}><Save size={16} /> {saving ? 'Saving...' : 'Save Post'}</button></div></div></div>}
      <AdminCRUDStyles /><style>{`.blog-filters{display:flex;gap:10px;margin-bottom:18px;flex-wrap:wrap}.blog-search{display:flex;align-items:center;gap:8px;background:var(--white);border:2px solid var(--gray-200);border-radius:8px;padding:0 10px;flex:1;min-width:220px}.blog-search input{border:0;outline:0;padding:10px 0;width:100%}.blog-filters select{border:2px solid var(--gray-200);border-radius:8px;padding:0 10px;background:var(--white);color:var(--gray-700)}.blog-admin-list{display:flex;flex-direction:column;gap:12px}.blog-admin-row{display:flex;gap:16px;align-items:center;background:var(--white);border-radius:var(--radius-md);padding:14px;box-shadow:var(--shadow-sm)}.blog-admin-thumb{width:80px;height:60px;border-radius:8px;overflow:hidden;flex-shrink:0;background:var(--gray-100)}.blog-admin-thumb img{width:100%;height:100%;object-fit:cover}.blog-admin-info{flex:1;min-width:0}.blog-admin-title-row{display:flex;align-items:center;gap:10px}.blog-admin-info h4{color:var(--navy-900);font-size:.95rem}.blog-admin-info p{font-size:.8rem;color:var(--gray-500);margin:4px 0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.blog-admin-meta{display:flex;gap:6px;align-items:center;flex-wrap:wrap}.blog-admin-actions{display:flex;gap:8px;flex-shrink:0}.blog-pagination{display:flex;align-items:center;justify-content:center;gap:16px;margin-top:20px;color:var(--gray-600);font-size:.85rem}.crud-success,.crud-error{padding:10px 14px;border-radius:8px;margin-bottom:16px;font-size:.85rem}.crud-success{color:var(--green-600);background:rgba(34,197,94,.1)}.crud-error{color:var(--red-500);background:rgba(239,68,68,.08)}.crud-modal-body textarea{width:100%;padding:10px 12px;border:2px solid var(--gray-200);border-radius:8px;font:inherit;resize:vertical;outline:none}.crud-modal-body textarea:focus{border-color:var(--gold-500)}.blog-image-upload{display:flex;flex-direction:column;gap:8px}.blog-image-label{font-size:.8rem;font-weight:600;color:var(--navy-900)}.blog-image-area{width:100%}.blog-image-preview{position:relative;width:100%;max-width:300px;border-radius:8px;overflow:hidden;box-shadow:var(--shadow-sm)}.blog-image-preview img{width:100%;display:block;aspect-ratio:16/9;object-fit:cover}.blog-image-remove{position:absolute;top:6px;right:6px;background:rgba(0,0,0,.6);color:var(--white);border:0;border-radius:50%;width:28px;height:28px;display:flex;align-items:center;justify-content:center;cursor:pointer;transition:background .2s}.blog-image-remove:hover{background:var(--red-500)}.blog-image-dropzone{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:28px;border:2px dashed var(--gray-200);border-radius:10px;cursor:pointer;color:var(--gray-400);transition:border-color .2s,color .2s;min-height:120px}.blog-image-dropzone:hover{border-color:var(--gold-500);color:var(--gold-600)}.blog-image-dropzone span{font-size:.85rem}.spin{animation:spin .8s linear infinite}@keyframes spin{from{transform:rotate(0)}to{transform:rotate(360deg)}}@media(max-width:700px){.blog-admin-row{align-items:flex-start;flex-wrap:wrap}.blog-admin-actions{width:100%;padding-left:96px}}`}</style>
    </div>
  )
}
