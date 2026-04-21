'use client';

import { useState, useEffect } from 'react';
import api from '@/lib/api';
import { Plus, Search, Loader2 } from 'lucide-react';

export default function DSATracker() {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [difficulty, setDifficulty] = useState('Easy');
  const [status, setStatus] = useState('Pending');
  const [submitting, setSubmitting] = useState(false);

  const fetchDSA = async () => {
    try {
      const res = await api.get('/dsa');
      setQuestions(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDSA();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post('/dsa', { title, difficulty, status });
      setShowForm(false);
      setTitle('');
      setDifficulty('Easy');
      setStatus('Pending');
      fetchDSA();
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
          <h1 className="text-3xl font-bold tracking-tight mb-2">DSA Tracker</h1>
          <p className="text-muted-foreground">Manage your LeetCode and Codeforces progress.</p>
        </div>
        <button 
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-500 text-white rounded-lg transition-colors font-medium shadow-md shadow-primary-500/20"
        >
          <Plus className="w-5 h-5" /> {showForm ? 'Cancel' : 'Add Question'}
        </button>
      </div>

      {showForm && (
        <div className="bg-secondary border border-border rounded-2xl p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Add New Question</h2>
          <form onSubmit={handleSubmit} className="flex gap-4 items-end">
            <div className="flex-1">
              <label className="block text-sm font-medium text-muted-foreground mb-1">Title</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-background border border-border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="e.g., Two Sum"
              />
            </div>
            <div className="w-48">
              <label className="block text-sm font-medium text-muted-foreground mb-1">Difficulty</label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
                className="w-full bg-background border border-border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>
            <div className="w-48">
              <label className="block text-sm font-medium text-muted-foreground mb-1">Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full bg-background border border-border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="Pending">Pending</option>
                <option value="Attempted">Attempted</option>
                <option value="Solved">Solved</option>
              </select>
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="bg-primary-600 hover:bg-primary-500 text-white font-semibold py-2 px-6 rounded-lg transition-colors h-[42px] disabled:opacity-70"
            >
              {submitting ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Save'}
            </button>
          </form>
        </div>
      )}

      <div className="bg-secondary border border-border rounded-2xl overflow-hidden flex flex-col">
        <div className="p-4 border-b border-border flex gap-4">
          <div className="relative flex-1">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Search questions..." 
              className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
        </div>

        {loading ? (
          <div className="p-12 flex justify-center">
            <Loader2 className="w-8 h-8 animate-spin text-primary-500" />
          </div>
        ) : questions.length === 0 ? (
          <div className="p-12 text-center text-muted-foreground flex flex-col items-center">
            <div className="w-16 h-16 bg-background rounded-full flex items-center justify-center mb-4 border border-border">
              <Search className="w-8 h-8 opacity-50" />
            </div>
            <p>No questions tracked yet. Add your first one to get started.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-background/50 border-b border-border">
                <tr>
                  <th className="px-6 py-4 font-medium text-muted-foreground text-sm">Title</th>
                  <th className="px-6 py-4 font-medium text-muted-foreground text-sm">Difficulty</th>
                  <th className="px-6 py-4 font-medium text-muted-foreground text-sm">Status</th>
                  <th className="px-6 py-4 font-medium text-muted-foreground text-sm">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {questions.map((q: any) => (
                  <tr key={q._id} className="hover:bg-background/50 transition-colors">
                    <td className="px-6 py-4 font-medium">{q.title}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        q.difficulty === 'Easy' ? 'bg-green-500/10 text-green-400' :
                        q.difficulty === 'Medium' ? 'bg-yellow-500/10 text-yellow-400' :
                        'bg-red-500/10 text-red-400'
                      }`}>
                        {q.difficulty}
                      </span>
                    </td>
                    <td className="px-6 py-4">{q.status}</td>
                    <td className="px-6 py-4">
                      <button className="text-primary-400 hover:text-primary-300 text-sm font-medium">Edit</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
