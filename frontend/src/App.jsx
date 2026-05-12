import { useState, useEffect } from 'react'
import axios from 'axios'
import { Bookmark, Archive, Tag, PlusCircle, Trash2, Edit3, Filter } from 'lucide-react'

/**
 * SmartNotes - Final Professional Implementation
 * Compliance: Phase 1 (CRUD) & Phase 2 (Tagging & Filtering)
 * All UI strings and comments are strictly in English.
 */
function App() {
  const [notes, setNotes] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [view, setView] = useState('active')
  const [selectedCategoryId, setSelectedCategoryId] = useState('all')

  const [showForm, setShowForm] = useState(false)
  const [noteForm, setNoteForm] = useState({ id: null, title: '', content: '', categoryIds: [] })
  const [isEditing, setIsEditing] = useState(false)

  const API_URL = 'http://localhost:8080/api/notes'
  const CAT_URL = 'http://localhost:8080/api/categories'

  const [newCatName, setNewCatName] = useState('');

  const fetchData = async () => {
    try {
      setLoading(true)
      const [notesRes, catsRes] = await Promise.all([
        axios.get(API_URL),
        axios.get(CAT_URL)
      ])
      setNotes(notesRes.data)
      setCategories(catsRes.data)
    } catch (error) {
      console.error("API Error: Connection failed.", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchData() }, [])

  const handleSaveNote = async (e) => {
    e.preventDefault()
    try {
      if (isEditing) {
        await axios.put(`${API_URL}/${noteForm.id}`, noteForm)
      } else {
        await axios.post(API_URL, noteForm)
      }
      resetForm()
      fetchData()
    } catch (error) {
      console.error("Save Error:", error)
    }
  }

  const startEdit = (note) => {
    setNoteForm({
      id: note.id,
      title: note.title,
      content: note.content,
      categoryIds: note.categories.map(c => c.id)
    })
    setIsEditing(true)
    setShowForm(true)
  }

  const resetForm = () => {
    setNoteForm({ id: null, title: '', content: '', categoryIds: [] })
    setIsEditing(false)
    setShowForm(false)
  }

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this note?")) {
      await axios.delete(`${API_URL}/${id}`)
      fetchData()
    }
  }

  const toggleArchive = async (id) => {
    try {
      await axios.patch(`${API_URL}/${id}/archive`)
      fetchData()
    } catch (error) {
      console.error("Archive Toggle Error:", error)
    }
  }

  // --- PHASE 2: FILTERING LOGIC ---
  const filteredNotes = notes.filter(note => {
    const matchesStatus = view === 'active' ? !note.archived : note.archived
    const matchesCategory = selectedCategoryId === 'all' ||
        note.categories.some(cat => cat.id === parseInt(selectedCategoryId))

    return matchesStatus && matchesCategory
  })

  const handleCreateCategory = async (e) => {
    e.preventDefault();
    if (!newCatName.trim()) return;
    try {
      await axios.post(CAT_URL, { name: newCatName });
      setNewCatName('');
      fetchData();
    } catch (error) {
      console.error("Failed to create category:", error);
    }
  };
  const handleDeleteCategory = async (id) => {
    if (window.confirm("Are you sure? This category will be removed from all associated notes.")) {
      try {
        await axios.delete(`${CAT_URL}/${id}`);
        fetchData();
      } catch (error) {
        console.error("Failed to delete category:", error);
      }
    }
  };

  const handleEditCategory = async (id, currentName) => {
    const newName = window.prompt("Enter the new name for this category:", currentName);
    if (newName && newName.trim() !== "" && newName !== currentName) {
      try {
        await axios.put(`${CAT_URL}/${id}`, { name: newName });
        fetchData();
      } catch (error) {
        console.error("Failed to update category:", error);
      }
    }
  };

  return (
      <div style={{ minHeight: '100vh', backgroundColor: '#f8fafc', padding: '40px 20px', fontFamily: '"Inter", sans-serif' }}>
        <header style={{ maxWidth: '1000px', margin: '0 auto 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 style={{ color: '#0f172a', fontSize: '2.2rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '12px', margin: 0 }}>
            SmartNotes <Bookmark size={32} color="#2563eb" fill="#2563eb" />
          </h1>
          <button
              onClick={() => setShowForm(!showForm)}
              style={{ backgroundColor: '#2563eb', color: 'white', padding: '12px 24px', borderRadius: '12px', border: 'none', cursor: 'pointer', fontWeight: '600', boxShadow: '0 4px 6px -1px rgba(37, 99, 235, 0.2)' }}
          >
            {showForm ? 'Cancel' : 'Add New Note'}
          </button>
        </header>

        {/* Filter Controls Section */}
        <section style={{ maxWidth: '1000px', margin: '0 auto 30px', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '20px' }}>
          <div style={{ display: 'flex', gap: '15px' }}>
            <button
                onClick={() => setView('active')}
                style={{ fontWeight: view === 'active' ? '700' : '400', color: view === 'active' ? '#2563eb' : '#64748b', background: 'none', border: 'none', cursor: 'pointer', borderBottom: view === 'active' ? '2px solid #2563eb' : 'none', paddingBottom: '5px', fontSize: '1rem' }}
            >
              Active Notes
            </button>
            <button
                onClick={() => setView('archived')}
                style={{ fontWeight: view === 'archived' ? '700' : '400', color: view === 'archived' ? '#2563eb' : '#64748b', background: 'none', border: 'none', cursor: 'pointer', borderBottom: view === 'archived' ? '2px solid #2563eb' : 'none', paddingBottom: '5px', fontSize: '1rem' }}
            >
              Archived
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'white', padding: '8px 15px', borderRadius: '10px', border: '1px solid #e2e8f0', boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}>
            <Filter size={18} color="#64748b" />
            <span style={{ fontSize: '14px', color: '#64748b', fontWeight: '500' }}>Category:</span>
            <select
                value={selectedCategoryId}
                onChange={(e) => setSelectedCategoryId(e.target.value)}
                style={{ border: 'none', outline: 'none', fontWeight: '600', color: '#1e293b', cursor: 'pointer', background: 'transparent' }}
            >
              <option value="all">All Tags</option>
              {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
        </section>

        {showForm && (
            <form onSubmit={handleSaveNote} style={{ maxWidth: '600px', margin: '0 auto 40px', background: 'white', padding: '25px', borderRadius: '16px', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)', border: '1px solid #e2e8f0' }}>
              <h2 style={{ margin: '0 0 20px 0', fontSize: '1.25rem', color: '#1e293b' }}>{isEditing ? 'Edit Existing Note' : 'Create New Note'}</h2>

              <input
                  type="text" placeholder="Note Title" value={noteForm.title} required
                  onChange={e => setNoteForm({...noteForm, title: e.target.value})}
                  style={{ width: '100%', padding: '12px', marginBottom: '15px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '1rem' }}
              />

              <textarea
                  placeholder="Note content..." value={noteForm.content}
                  onChange={e => setNoteForm({...noteForm, content: e.target.value})}
                  style={{ width: '100%', padding: '12px', marginBottom: '15px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '1rem', minHeight: '120px', resize: 'vertical' }}
              />

              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '13px', color: '#64748b', marginBottom: '8px', fontWeight: '500' }}>
                  Select Categories (Hold Ctrl/Cmd to select or deselect multiple):
                </label>
                <select
                    multiple
                    value={noteForm.categoryIds}
                    onChange={e => setNoteForm({...noteForm, categoryIds: Array.from(e.target.selectedOptions, o => parseInt(o.value))})}
                    style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', minHeight: '100px', fontSize: '0.95rem' }}
                >
                  {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <button type="submit" style={{ flex: 1, padding: '12px', background: '#10b981', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', fontSize: '1rem' }}>
                  {isEditing ? 'Update Note' : 'Save Note'}
                </button>
                <button type="button" onClick={resetForm} style={{ padding: '12px 20px', background: '#f1f5f9', color: '#64748b', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '600' }}>
                  Cancel
                </button>
              </div>
            </form>
        )}

        <main style={{ maxWidth: '1000px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '25px' }}>
          {loading ? (
              <p style={{ textAlign: 'center', gridColumn: '1/-1', color: '#64748b' }}>Syncing data with server...</p>
          ) : filteredNotes.length === 0 ? (
              <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '60px', color: '#94a3b8', background: 'white', borderRadius: '20px', border: '2px dashed #e2e8f0' }}>
                <h3 style={{ margin: 0 }}>No notes found</h3>
                <p>Try changing the category filter or add a new note.</p>
              </div>
          ) : (
              filteredNotes.map(note => (
                  <div key={note.id} style={{ background: 'white', padding: '24px', borderRadius: '20px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', transition: 'transform 0.2s ease' }}>
                    <div>
                      <h3 style={{ margin: '0 0 12px 0', color: '#1e293b', fontSize: '1.2rem' }}>{note.title}</h3>
                      <p style={{ color: '#475569', fontSize: '0.95rem', lineHeight: '1.6', margin: 0 }}>{note.content}</p>

                      <div style={{ marginTop: '18px', display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                        {note.categories && note.categories.map(c => (
                            <span key={c.id} style={{ background: '#eff6ff', color: '#2563eb', fontSize: '11px', padding: '4px 10px', borderRadius: '12px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px', border: '1px solid #dbeafe' }}>
                      {c.name}
                    </span>
                        ))}
                      </div>
                    </div>

                    <div style={{ marginTop: '25px', paddingTop: '15px', borderTop: '1px solid #f1f5f9', display: 'flex', justifyContent: 'flex-end', gap: '15px' }}>
                      <button onClick={() => startEdit(note)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#6366f1', transition: 'color 0.2s' }} title="Edit Note"><Edit3 size={20} /></button>
                      <button onClick={() => toggleArchive(note.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: note.archived ? '#f59e0b' : '#cbd5e1' }} title={note.archived ? "Unarchive" : "Archive"}><Archive size={20} fill={note.archived ? "#f59e0b" : "none"} /></button>
                      <button onClick={() => handleDelete(note.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#ef4444' }} title="Delete Note"><Trash2 size={20} /></button>
                    </div>
                  </div>
              ))
          )}
        </main>
        <aside style={{ maxWidth: '1000px', margin: '20px auto', padding: '20px', background: 'white', borderRadius: '15px', border: '1px solid #e2e8f0' }}>
          <h3 style={{ margin: '0 0 15px 0', color: '#1e293b' }}>Manage Categories</h3>

          {/* Creation Form */}
          <form onSubmit={handleCreateCategory} style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
            <input
                type="text"
                placeholder="New category name..."
                value={newCatName}
                onChange={(e) => setNewCatName(e.target.value)}
                style={{ padding: '8px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', flex: 1, outline: 'none' }}
            />
            <button
                type="submit"
                style={{ padding: '8px 20px', background: '#2563eb', color: 'white', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer' }}
            >
              Add Tag
            </button>
          </form>

          {/* Category List with Actions */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <p style={{ fontSize: '13px', color: '#64748b', fontWeight: '600' }}>Existing Categories:</p>
            {categories.map(cat => (
                <div key={cat.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px', background: '#f8fafc', borderRadius: '10px', border: '1px solid #f1f5f9' }}>
                  <span style={{ fontWeight: '500', color: '#334155' }}>#{cat.name}</span>
                  <div style={{ display: 'flex', gap: '12px' }}>
                    <button
                        onClick={() => handleEditCategory(cat.id, cat.name)}
                        style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#6366f1' }}
                        title="Edit Category"
                    >
                      <Edit3 size={16} />
                    </button>
                    <button
                        onClick={() => handleDeleteCategory(cat.id)}
                        style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#ef4444' }}
                        title="Delete Category"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
            ))}
          </div>
        </aside>
      </div>
  )
}

export default App