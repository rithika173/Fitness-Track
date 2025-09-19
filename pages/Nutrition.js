import React, { useEffect, useState } from 'react';

const STORAGE_KEY = 'ft_nutrition';

function Nutrition() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ id: null, meal: 'Breakfast', calories: 400, protein: 20, carbs: 50, fat: 15, notes: '' });

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) setItems(JSON.parse(raw));
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const resetForm = () => setForm({ id: null, meal: 'Breakfast', calories: 400, protein: 20, carbs: 50, fat: 15, notes: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.id) {
      setItems(prev => prev.map(it => (it.id === form.id ? { ...form } : it)));
    } else {
      setItems(prev => [{ ...form, id: Date.now().toString(), date: new Date().toISOString() }, ...prev]);
    }
    resetForm();
  };

  const editItem = (it) => setForm({ id: it.id, meal: it.meal, calories: it.calories, protein: it.protein, carbs: it.carbs, fat: it.fat, notes: it.notes || '' });
  const removeItem = (id) => setItems(prev => prev.filter(it => it.id !== id));

  const totals = items.reduce((acc, it) => ({
    calories: acc.calories + (Number(it.calories) || 0),
    protein: acc.protein + (Number(it.protein) || 0),
    carbs: acc.carbs + (Number(it.carbs) || 0),
    fat: acc.fat + (Number(it.fat) || 0)
  }), { calories: 0, protein: 0, carbs: 0, fat: 0 });

  return (
    <div className="min-h-screen px-4 py-6">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="glass-card p-5">
          <h2 className="text-xl font-semibold gradient-text mb-4">Nutrition</h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-2 md:grid-cols-6 gap-3 items-end">
            <div className="md:col-span-2">
              <label className="block text-black dark:text-white/80 mb-1">Meal</label>
              <select value={form.meal} onChange={(e)=>setForm(f=>({ ...f, meal: e.target.value }))} className="w-full rounded-xl bg-white dark:bg-white/10 border border-gray-300 dark:border-white/20 px-3 py-2 text-black dark:text-white">
                <option>Breakfast</option>
                <option>Lunch</option>
                <option>Dinner</option>
                <option>Snack</option>
              </select>
            </div>
            <div>
              <label className="block text-black dark:text-white/80 mb-1">Calories</label>
              <input type="number" value={form.calories} onChange={(e)=>setForm(f=>({ ...f, calories: Number(e.target.value) }))} className="w-full rounded-xl bg-white dark:bg-white/10 border border-gray-300 dark:border-white/20 px-3 py-2 text-black dark:text-white" />
            </div>
            <div>
              <label className="block text-black dark:text-white/80 mb-1">Protein</label>
              <input type="number" value={form.protein} onChange={(e)=>setForm(f=>({ ...f, protein: Number(e.target.value) }))} className="w-full rounded-xl bg-white dark:bg-white/10 border border-gray-300 dark:border-white/20 px-3 py-2 text-black dark:text-white" />
            </div>
            <div>
              <label className="block text-black dark:text-white/80 mb-1">Carbs</label>
              <input type="number" value={form.carbs} onChange={(e)=>setForm(f=>({ ...f, carbs: Number(e.target.value) }))} className="w-full rounded-xl bg-white dark:bg-white/10 border border-gray-300 dark:border-white/20 px-3 py-2 text-black dark:text-white" />
            </div>
            <div>
              <label className="block text-black dark:text-white/80 mb-1">Fat</label>
              <input type="number" value={form.fat} onChange={(e)=>setForm(f=>({ ...f, fat: Number(e.target.value) }))} className="w-full rounded-xl bg-white dark:bg-white/10 border border-gray-300 dark:border-white/20 px-3 py-2 text-black dark:text-white" />
            </div>
            <div className="md:col-span-6">
              <label className="block text-black dark:text-white/80 mb-1">Notes</label>
              <input value={form.notes} onChange={(e)=>setForm(f=>({ ...f, notes: e.target.value }))} className="w-full rounded-xl bg-white dark:bg-white/10 border border-gray-300 dark:border-white/20 px-3 py-2 text-black dark:text-white" />
            </div>
            <div className="md:col-span-6">
              <button className="btn-primary w-full">{form.id ? 'Update Meal' : 'Add Meal'}</button>
            </div>
          </form>
        </div>

        <div className="glass-card p-5">
          <h3 className="text-lg font-semibold gradient-text mb-3">Today</h3>
          <div className="text-black dark:text-white/90 mb-3">Total: {totals.calories} kcal · P {totals.protein}g · C {totals.carbs}g · F {totals.fat}g</div>
          <div className="space-y-3">
            {items.length === 0 && <div className="text-black dark:text-white/70">No meals yet.</div>}
            {items.map(it => (
              <div key={it.id} className="flex flex-col md:flex-row md:items-center md:justify-between bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl p-3 gap-2">
                <div className="text-black dark:text-white/90">
                  <div className="font-semibold">{it.meal} · {it.calories} kcal</div>
                  <div className="text-black/70 dark:text-white/70 text-sm">P {it.protein}g · C {it.carbs}g · F {it.fat}g · {new Date(it.date).toLocaleString()} {it.notes ? `· ${it.notes}` : ''}</div>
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

export default Nutrition;


