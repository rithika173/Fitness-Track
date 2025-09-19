import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import { Link } from 'react-router-dom';
import { computeGamificationSummary } from '../services/gamification';

const STORAGE_KEY = 'ft_user_data';

function Dashboard() {
  const [userData, setUserData] = useState({
    name: 'Alex Johnson',
    photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    height: 175,
    steps: 8420,
    targetSteps: 10000,
    calories: 1850,
    targetCalories: 2000,
    activeMinutes: 45,
    targetActiveMinutes: 60,
    waterIntake: 6,
    targetWater: 8,
    weight: 72.5,
    weightChange: -1.2,
    streak: 7,
    weeklyData: [65, 68, 67, 69, 71, 70, 72.5]
  });

  const updateUserData = (field, value) => {
    setUserData(prev => ({ ...prev, [field]: value }));
  };

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        setUserData(prev => ({ ...prev, ...parsed }));
      } catch {}
    } else {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(userData));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(userData));
  }, [userData]);

  const bmi = (() => {
    const h = Number(userData.height);
    const w = Number(userData.weight);
    if (!h || !w) return null;
    const m = h / 100;
    return +(w / (m * m)).toFixed(1);
  })();

  const bmiStatus = (() => {
    if (bmi == null) return '';
    if (bmi < 18.5) return 'Underweight';
    if (bmi < 25) return 'Normal';
    if (bmi < 30) return 'Overweight';
    return 'Obese';
  })();

  const gamify = computeGamificationSummary();

  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-6 max-w-7xl">
        <Header userData={userData} />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="glass-card p-4">
            <div className="text-sm text-black dark:text-white/80">BMI</div>
            <div className="text-2xl font-bold">{bmi ?? '-'}</div>
            {bmi != null && <div className="text-sm mt-1 text-black dark:text-white/80">Status: {bmiStatus}</div>}
          </div>
          <div className="glass-card p-4">
            <div className="text-sm text-black dark:text-white/80">Streak</div>
            <div className="text-2xl font-bold">{gamify.streak} days</div>
          </div>
          <div className="glass-card p-4">
            <div className="text-sm text-black dark:text-white/80">Level</div>
            <div className="text-2xl font-bold">{gamify.level}</div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Link to="/workouts" className="glass-card p-5 hover:shadow-xl">
            <div className="text-lg font-semibold">Workouts</div>
            <div className="text-sm text-black dark:text-white/80">Log and review sessions</div>
          </Link>
          <Link to="/nutrition" className="glass-card p-5 hover:shadow-xl">
            <div className="text-lg font-semibold">Nutrition</div>
            <div className="text-sm text-black dark:text-white/80">Track your meals</div>
          </Link>
          <Link to="/mood" className="glass-card p-5 hover:shadow-xl">
            <div className="text-lg font-semibold">Mood</div>
            <div className="text-sm text-black dark:text-white/80">Daily journal</div>
          </Link>
          <Link to="/gamification" className="glass-card p-5 hover:shadow-xl">
            <div className="text-lg font-semibold">Gamification</div>
            <div className="text-sm text-black dark:text-white/80">Badges and levels</div>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;


