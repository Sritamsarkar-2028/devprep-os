'use client';

import { useState, useEffect } from 'react';
import api from '@/lib/api';
import { Plus, BookOpen, Loader2 } from 'lucide-react';

export default function NotesTracker() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  
  // Form State
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('General');
  const [submitting, setSubmitting] = useState(false);

  const fetchNotes = async () => {
    try {
      const res = await api.get('/notes');
      setNotes(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post('/notes', { title, content, category });
      setShowForm(false);
      setTitle('');
      setContent('');
      setCategory('General');
      fetchNotes(); // Refresh list
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Knowledge Base</h1>
          <p className="text-muted-foreground">Manage your notes for System Design, GATE, and frameworks.</p>
        </div>
        <button 
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-500 text-white rounded-lg transition-colors font-medium shadow-md shadow-primary-500/20"
        >
          <Plus className="w-5 h-5" /> {showForm ? 'Cancel' : 'New Note'}
        </button>
      </div>

      {showForm && (
        <div className="bg-secondary border border-border rounded-2xl p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Create New Note</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-1">Title</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-background border border-border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  placeholder="e.g., CAP Theorem"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-1">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-background border border-border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  <option value="System Design">System Design</option>
                  <option value="GATE">GATE</option>
                  <option value="Web Dev">Web Dev</option>
                  <option value="AI/ML">AI/ML</option>
                  <option value="Cloud">Cloud</option>
                  <option value="DevOps">DevOps</option>
                  <option value="General">General</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-1">Content (Markdown supported in future)</label>
              <textarea
                required
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={6}
                className="w-full bg-background border border-border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="Write your notes here..."
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="bg-primary-600 hover:bg-primary-500 text-white font-semibold py-2 px-6 rounded-lg transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
            >
              {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Save Note'}
            </button>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <div className="col-span-full flex justify-center p-8">
            <Loader2 className="w-8 h-8 animate-spin text-primary-500" />
          </div>
        ) : notes.length === 0 ? (
          <div className="col-span-full text-center text-muted-foreground py-12">
            No notes created yet.
          </div>
        ) : (
          notes.map((note: any) => (
            <div key={note._id} className="bg-secondary border border-border rounded-2xl p-6 hover:border-primary-500/50 transition-colors flex flex-col h-64">
              <div className="flex justify-between items-start mb-4">
                <div className="w-10 h-10 rounded-lg bg-background flex items-center justify-center shadow-inner">
                  <BookOpen className="w-5 h-5 text-green-400" />
                </div>
                <span className="px-2 py-1 bg-background text-xs font-medium rounded text-muted-foreground border border-border">
                  {note.category}
                </span>
              </div>
              <h3 className="text-lg font-semibold mb-2 line-clamp-1">{note.title}</h3>
              <p className="text-muted-foreground text-sm line-clamp-4 flex-1 whitespace-pre-wrap">
                {note.content}
              </p>
              <p className="text-xs text-muted-foreground mt-4 pt-4 border-t border-border">
                {new Date(note.createdAt).toLocaleDateString()}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
