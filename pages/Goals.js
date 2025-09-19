import React, { useEffect, useState } from 'react';
import { computeGamificationSummary } from '../services/gamification';

const STORAGE_KEY = 'ft_goals';

function Goals() {
  const [goals, setGoals] = useState({ steps: 10000, calories: 2000, activeMinutes: 60, water: 8 });
  const [badges, setBadges] = useState([]);

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) setGoals(JSON.parse(raw));
    setBadges(computeGamificationSummary().badges);
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(goals));
  }, [goals]);

  return (
    <div className="min-h-screen px-4 py-6">
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="glass-card p-5">
          <h2 className="text-xl font-semibold gradient-text mb-4">Goals</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm text-gray-700 dark:text-white/80 mb-1">Steps</label>
              <input type="number" value={goals.steps} onChange={(e)=>setGoals(g=>({ ...g, steps: Number(e.target.value) }))} className="w-full rounded-xl bg-white/10 dark:bg-white/10 border border-white/20 px-3 py-2 text-gray-900 dark:text-white" />
            </div>
            <div>
              <label className="block text-sm text-gray-700 dark:text-white/80 mb-1">Calories</label>
              <input type="number" value={goals.calories} onChange={(e)=>setGoals(g=>({ ...g, calories: Number(e.target.value) }))} className="w-full rounded-xl bg-white/10 dark:bg-white/10 border border-white/20 px-3 py-2 text-gray-900 dark:text-white" />
            </div>
            <div>
              <label className="block text-sm text-gray-700 dark:text-white/80 mb-1">Active min</label>
              <input type="number" value={goals.activeMinutes} onChange={(e)=>setGoals(g=>({ ...g, activeMinutes: Number(e.target.value) }))} className="w-full rounded-xl bg-white/10 dark:bg-white/10 border border-white/20 px-3 py-2 text-gray-900 dark:text-white" />
            </div>
            <div>
              <label className="block text-sm text-gray-700 dark:text-white/80 mb-1">Water (cups)</label>
              <input type="number" value={goals.water} onChange={(e)=>setGoals(g=>({ ...g, water: Number(e.target.value) }))} className="w-full rounded-xl bg-white/10 dark:bg-white/10 border border-white/20 px-3 py-2 text-gray-900 dark:text-white" />
            </div>
          </div>
        </div>

        <div className="glass-card p-5">
          <h3 className="text-lg font-semibold gradient-text mb-2">Achievements</h3>
          <div className="flex flex-wrap gap-2">
            {badges.length === 0 && <div className="text-gray-700 dark:text-white/80">No badges yet. Keep going!</div>}
            {badges.map(b => (
              <div key={b.id} className="px-3 py-2 rounded-xl bg-white/70 dark:bg-white/10 border border-white/40 dark:border-white/20 text-gray-900 dark:text-white/90 text-sm">
                {b.name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Goals;


