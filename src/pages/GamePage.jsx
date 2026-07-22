import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';

const MOODRUNNER_URL = import.meta.env.VITE_MOODRUNNER_URL || 'http://localhost:5174';

export default function GamePage() {
  const { user, logout } = useAuth();
  const [launched, setLaunched] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      const token = localStorage.getItem('moodrunner_token');
      window.location.href = `${MOODRUNNER_URL}/?token=${encodeURIComponent(token)}`;
      setLaunched(true);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="centered-screen">
      <div className="launch-card">
        <h1>Welcome{user?.name ? `, ${user.name}` : ''}!</h1>
        <p>Launching MoodRunner...</p>
        <div className="spinner" />
        {launched && (
          <p className="small-note">
            Game not opening automatically?{' '}
            <a href={`${MOODRUNNER_URL}/?token=${encodeURIComponent(localStorage.getItem('moodrunner_token'))}`}>Click here to launch MoodRunner</a>
          </p>
        )}
        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </div>
    </div>
  );
}
