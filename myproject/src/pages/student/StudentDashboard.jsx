import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { io } from 'socket.io-client';
import axios from 'axios';

const socket = io('http://localhost:5000');

const StudentDashboard = () => {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user'));
    const [flashNews, setFlashNews] = useState("");

    useEffect(() => {
        const fetchLatestEvent = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/api/events/all?t=${Date.now()}`);
                if (res.data && res.data.length > 0) {
                    const sorted = [...res.data].sort((a, b) => b._id.localeCompare(a._id));
                    setFlashNews(`NEW_JOB_AVAILABLE: ${sorted[0].title} at ${sorted[0].venue}`);
                }
            } catch (err) { console.error(err); }
        };
        fetchLatestEvent();
        socket.on('newEvent', (data) => setFlashNews(`EMERGENCY_UPDATE: ${data.title} is now LIVE!`));
        return () => socket.off('newEvent');
    }, []);

    return (
        <div className="min-h-screen bg-[#F0F7FF] p-8 font-sans">
            <div className="max-w-6xl mx-auto">
                {/* Header Section */}
                <div className="bg-white rounded-3xl p-10 border border-[#DBEAFE] shadow-sm mb-8 flex justify-between items-center">
                    <div>
                        <p className="text-[#3B82F6] font-bold text-xs uppercase tracking-[0.2em]">Deployment Status: Active</p>
                        <h1 className="text-4xl font-black text-[#1E3A8A] mt-2">Welcome, {user?.name || 'Operator'}</h1>
                    </div>
                    <div className="text-right">
                        <p className="text-[#2E5C8A] font-bold">{user?.deptNo}</p>
                        <span className="px-3 py-1 bg-[#E8F4FD] text-[#2563EB] text-[10px] rounded-full font-bold border border-[#BFDBFE]">LEVEL_STUDENT</span>
                    </div>
                </div>

                {/* Flash News Bar */}
                {flashNews && (
                    <div className="bg-[#2563EB] text-white p-4 rounded-xl mb-8 flex items-center gap-4 animate-pulse border-b-4 border-[#1E3A8A]">
                        <span className="font-black bg-white text-[#2563EB] px-2 py-0.5 rounded text-xs">NEWS</span>
                        <marquee className="font-bold text-sm tracking-wide">{flashNews}</marquee>
                    </div>
                )}

                {/* Navigation Cards */}
                <div className="grid md:grid-cols-2 gap-8">
                    {[
                        { title: 'OPPORTUNITIES', desc: 'Discover active drives and track critical registration deadlines.', icon: '🔭', link: '/student/calendar', btnColor: 'bg-[#2563EB]' },
                        { title: 'MISSION_LOG', desc: 'Monitor your active deployment applications and status.', icon: '🗺️', link: '/student/my-events', btnColor: 'bg-[#2E5C8A]' }
                    ].map((gate, i) => (
                        <div key={i} onClick={() => navigate(gate.link)} 
                             className="group bg-white border border-[#DBEAFE] p-10 rounded-3xl cursor-pointer transition-all hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(37,99,235,0.15)]">
                            <div className="text-5xl mb-6">{gate.icon}</div>
                            <h3 className="text-2xl font-black mb-2 tracking-tight text-[#1E3A8A]">{gate.title}</h3>
                            <p className="text-[#2E5C8A]/70 text-sm mb-8 leading-relaxed">{gate.desc}</p>
                            <button className={`px-6 py-2 ${gate.btnColor} text-white rounded-lg font-bold text-xs`}>ACCESS_PATHWAY →</button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
export default StudentDashboard;