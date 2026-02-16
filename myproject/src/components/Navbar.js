import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user'));

    const handleLogout = () => {
        localStorage.clear();
        navigate('/');
    };

    if (!user) return null;

    return (
        <nav className="sticky top-0 z-50 bg-black/60 backdrop-blur-md border-b border-white/10 px-8 py-4">
            <div className="max-w-7xl mx-auto flex justify-between items-center">
                <div className="text-2xl font-bold bg-gradient-to-r from-[#2563EB] to-[#60A5FA] bg-clip-text text-transparent">
                    PlacementPortal
                </div>
                <div className="flex items-center gap-6">
                    <div className="flex gap-5 text-sm font-medium uppercase tracking-wider">
                        {user.role === 'admin' ? (
                            <>
                                <Link to="/admin/dashboard" className="text-white hover:text-[#3B82F6] transition-colors">Dashboard</Link>
                                <Link to="/admin/create" className="text-white hover:text-[#3B82F6] transition-colors">Create Event</Link>
                            </>
                        ) : (
                            <>
                                <Link to="/student/calendar" className="text-white hover:text-[#3B82F6] transition-colors">Calendar</Link>
                                <Link to="/student/my-events" className="text-white hover:text-[#3B82F6] transition-colors">My Registrations</Link>
                            </>
                        )}
                    </div>
                    <button 
                        onClick={handleLogout} 
                        className="bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white border border-red-500/30 px-4 py-2 rounded-lg text-xs font-bold transition-all uppercase tracking-tighter"
                    >
                        Logout
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;