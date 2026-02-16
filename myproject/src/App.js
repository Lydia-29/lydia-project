import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { io } from 'socket.io-client';
import './index.css';

// Import Components
import Navbar from './components/Navbar';

// Import Pages
import Login from './pages/Login'; 
import AdminDashboard from './pages/admin/AdminDashboard';
import CreateEvent from './pages/admin/CreateEvent';
import StudentCalendar from './pages/student/StudentCalendar';
import MyEvents from './pages/student/MyEvents';
import StudentDashboard from './pages/student/StudentDashboard';

const socket = io('http://localhost:5000');

function App() {
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    // Royal Blue Notification Logic
    socket.on('notification', (data) => {
      setNotification(data.message);
      
      // Auto-remove notification after 5 seconds
      setTimeout(() => {
        setNotification(null);
      }, 5000);
    });

    return () => socket.off('notification');
  }, []);

  return (
    <Router>
      <div className="min-h-screen bg-[#F0F7FF] font-sans">
        <Navbar />
        
        {/* Floating Notification UI */}
        {notification && (
          <div className="fixed top-20 right-5 z-[9999] animate-bounce">
            <div className="bg-[#2563EB] text-white px-6 py-4 rounded-xl shadow-2xl border border-[#3B82F6] flex items-center gap-3">
              <span className="text-xl">📢</span>
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest opacity-80">System Alert</p>
                <p className="font-bold text-sm">{notification}</p>
              </div>
            </div>
          </div>
        )}

        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/student/dashboard" element={<StudentDashboard />} />
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/create" element={<CreateEvent />} />
            <Route path="/student/calendar" element={<StudentCalendar />} />
            <Route path="/student/my-events" element={<MyEvents />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;