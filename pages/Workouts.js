import React, { useEffect, useState } from 'react';

const STORAGE_KEY = 'ft_workouts';

function Workouts() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ id: null, type: 'Run', duration: 30, calories: 250, notes: '' });

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) setItems(JSON.parse(raw));
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const resetForm = () => setForm({ id: null, type: 'Run', duration: 30, calories: 250, notes: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.id) {
      setItems(prev => prev.map(it => (it.id === form.id ? { ...form } : it)));
    } else {
      setItems(prev => [{ ...form, id: Date.now().toString(), date: new Date().toISOString() }, ...prev]);
    }
    resetForm();
  };

  const editItem = (it) => setForm({ id: it.id, type: it.type, duration: it.duration, calories: it.calories, notes: it.notes || '' });
  const removeItem = (id) => setItems(prev => prev.filter(it => it.id !== id));

  return (
    <div className="min-h-screen px-4 py-6">
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="glass-card p-5">
          <h2 className="text-xl font-semibold gradient-text mb-4">Workouts</h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
            <div>
              <label className="block text-black dark:text-white/80 mb-1">Type</label>
              <select value={form.type} onChange={(e)=>setForm(f=>({ ...f, type: e.target.value }))} className="w-full rounded-xl bg-white dark:bg-white/10 border border-gray-300 dark:border-white/20 px-3 py-2 text-black dark:text-white">
                <option>Run</option>
                <option>Walk</option>
                <option>Cycling</option>
                <option>Gym</option>
                <option>Yoga</option>
              </select>
            </div>
            <div>
              <label className="block text-black dark:text-white/80 mb-1">Duration (min)</label>
              <input type="number" value={form.duration} onChange={(e)=>setForm(f=>({ ...f, duration: Number(e.target.value) }))} className="w-full rounded-xl bg-white dark:bg-white/10 border border-gray-300 dark:border-white/20 px-3 py-2 text-black dark:text-white" />
            </div>
            <div>
              <label className="block text-black dark:text-white/80 mb-1">Calories</label>
              <input type="number" value={form.calories} onChange={(e)=>setForm(f=>({ ...f, calories: Number(e.target.value) }))} className="w-full rounded-xl bg-white dark:bg-white/10 border border-gray-300 dark:border-white/20 px-3 py-2 text-black dark:text-white" />
            </div>
            <div className="md:col-span-4">
              <label className="block text-black dark:text-white/80 mb-1">Notes</label>
              <input value={form.notes} onChange={(e)=>setForm(f=>({ ...f, notes: e.target.value }))} className="w-full rounded-xl bg-white dark:bg-white/10 border border-gray-300 dark:border-white/20 px-3 py-2 text-black dark:text-white" />
            </div>
            <div className="md:col-span-4">
              <button className="btn-primary w-full">{form.id ? 'Update Workout' : 'Add Workout'}</button>
            </div>
          </form>
        </div>

        <div className="glass-card p-5">
          <h3 className="text-lg font-semibold gradient-text mb-3">History</h3>
          <div className="space-y-3">
            {items.length === 0 && <div className="text-black dark:text-white/70">No workouts yet.</div>}
            {items.map(it => (
              <div key={it.id} className="flex flex-col md:flex-row md:items-center md:justify-between bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl p-3 gap-2">
                <div className="text-black dark:text-white/90">
                  <div className="font-semibold">{it.type} · {it.duration} min · {it.calories} kcal</div>
                  <div className="text-black/70 dark:text-white/70 text-sm">{new Date(it.date).toLocaleString()} {it.notes ? `· ${it.notes}` : ''}</div>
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

export default Workouts;


