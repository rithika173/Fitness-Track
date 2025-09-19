import React, { useEffect, useState } from 'react';

const STORAGE_KEY = 'ft_mood';
const MOODS = ['😀 Great', '🙂 Good', '😐 Okay', '😕 Meh', '😞 Bad'];

function Mood() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ id: null, mood: MOODS[1], note: '' });

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) setItems(JSON.parse(raw));
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const resetForm = () => setForm({ id: null, mood: MOODS[1], note: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.id) {
      setItems(prev => prev.map(it => (it.id === form.id ? { ...form } : it)));
    } else {
      setItems(prev => [{ ...form, id: Date.now().toString(), date: new Date().toISOString() }, ...prev]);
    }
    resetForm();
  };

  const editItem = (it) => setForm({ id: it.id, mood: it.mood, note: it.note || '' });
  const removeItem = (id) => setItems(prev => prev.filter(it => it.id !== id));

  return (
    <div className="min-h-screen px-4 py-6">
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="glass-card p-5">
          <h2 className="text-xl font-semibold gradient-text mb-4">Mood</h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
            <div className="md:col-span-2">
              <label className="block text-black dark:text-white/80 mb-1">How are you?</label>
              <select value={form.mood} onChange={(e)=>setForm(f=>({ ...f, mood: e.target.value }))} className="w-full rounded-xl bg-white dark:bg-white/10 border border-gray-300 dark:border-white/20 px-3 py-2 text-black dark:text-white">
                {MOODS.map(m => <option key={m}>{m}</option>)}
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-black dark:text-white/80 mb-1">Note</label>
              <input value={form.note} onChange={(e)=>setForm(f=>({ ...f, note: e.target.value }))} className="w-full rounded-xl bg-white dark:bg-white/10 border border-gray-300 dark:border-white/20 px-3 py-2 text-black dark:text-white" />
            </div>
            <div className="md:col-span-4">
              <button className="btn-primary w-full">{form.id ? 'Update Entry' : 'Add Entry'}</button>
            </div>
          </form>
        </div>

        <div className="glass-card p-5">
          <h3 className="text-lg font-semibold gradient-text mb-3">Journal</h3>
          <div className="space-y-3">
            {items.length === 0 && <div className="text-black dark:text-white/70">No entries yet.</div>}
            {items.map(it => (
              <div key={it.id} className="flex flex-col md:flex-row md:items-center md:justify-between bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl p-3 gap-2">
                <div className="text-black dark:text-white/90">
                  <div className="font-semibold">{it.mood}</div>
                  <div className="text-black/70 dark:text-white/70 text-sm">{new Date(it.date).toLocaleString()} {it.note ? `· ${it.note}` : ''}</div>
                </div>
                <div className="flex gap-2">
                  <button className="btn-secondary" onClick={()=>editItem(it)}>Edit</button>
                  <button className="btn-secondary" onClick={()=>removeItem(it.id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Mood;


