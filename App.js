import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import HeaderNav from './components/HeaderNav';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Workouts from './pages/Workouts';
import Nutrition from './pages/Nutrition';
import Mood from './pages/Mood';
import GamificationPage from './pages/GamificationPage';
import AppLayout from './layouts/AppLayout';
import Goals from './pages/Goals';
import Profile from './pages/Profile';

function App() {
  return (
    <>
      <Routes>
        <Route element={<ProtectedRoute />}> 
          <Route element={<AppLayout />}> 
            <Route index element={<Dashboard />} />
            <Route path="/dashboard" element={<Navigate to="/" replace />} />
            <Route path="/workouts" element={<Workouts />} />
            <Route path="/nutrition" element={<Nutrition />} />
            <Route path="/mood" element={<Mood />} />
            <Route path="/gamification" element={<GamificationPage />} />
            <Route path="/goals" element={<Goals />} />
            <Route path="/profile" element={<Profile />} />
          </Route>
        </Route>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;

