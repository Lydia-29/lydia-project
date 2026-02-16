import React, { useState } from 'react';
import axios from 'axios';
import { io } from 'socket.io-client';
import { useNavigate } from 'react-router-dom';

const socket = io('http://localhost:5000');

const CreateEvent = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ 
        title: '', 
        description: '', 
        startTime: '', 
        endDate: '', 
        venue: '',
        category: 'Company Placement Drive',
        minCgpa: ''
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/events/create', formData);
            socket.emit('adminPublishEvent', {
                title: formData.title,
                message: `NEW_JOB_ALERT: ${formData.title} is now open for applications!`
            });
            alert("✨ Event Published Successfully!");
            navigate('/admin/dashboard');
        } catch (err) {
            alert("Failed to publish event.");
        }
    };

    return (
        <div className="min-h-screen bg-[#F0F7FF] py-12 px-4">
            <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl border border-[#DBEAFE] overflow-hidden">
                <div className="bg-[#2563EB] p-6">
                    <h2 className="text-2xl font-bold text-white uppercase tracking-tight">Create Mission Briefing</h2>
                    <p className="text-[#DBEAFE] text-xs">Deploy new placement opportunities to the student network.</p>
                </div>
                
                <form onSubmit={handleSubmit} className="p-8 space-y-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div className="space-y-1">
                            <label className="text-[10px] font-bold text-[#2E5C8A] uppercase">Mission Title</label>
                            <input type="text" className="w-full p-3 bg-[#F8FAFC] border border-[#DBEAFE] rounded-lg focus:ring-2 focus:ring-[#3B82F6] outline-none" 
                                placeholder="e.g. Google Recruitment 2024" value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} required />
                        </div>
                        <div className="space-y-1">
                            <label className="text-[10px] font-bold text-[#2E5C8A] uppercase">Minimum CGPA</label>
                            <input type="number" step="0.01" className="w-full p-3 bg-[#F8FAFC] border border-[#DBEAFE] rounded-lg focus:ring-2 focus:ring-[#3B82F6] outline-none" 
                                placeholder="7.5" value={formData.minCgpa} onChange={(e) => setFormData({...formData, minCgpa: e.target.value})} required />
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label className="text-[10px] font-bold text-[#2E5C8A] uppercase">Objective Description</label>
                        <textarea className="w-full p-3 bg-[#F8FAFC] border border-[#DBEAFE] rounded-lg focus:ring-2 focus:ring-[#3B82F6] outline-none h-32" 
                            placeholder="Detail the job roles and requirements..." value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} required />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div className="space-y-1">
                            <label className="text-[10px] font-bold text-[#2E5C8A] uppercase">Start Date & Time</label>
                            <input type="datetime-local" className="w-full p-3 bg-[#F8FAFC] border border-[#DBEAFE] rounded-lg focus:ring-2 focus:ring-[#3B82F6] outline-none" 
                                value={formData.startTime} onChange={(e) => setFormData({...formData, startTime: e.target.value})} required />
                        </div>
                        <div className="space-y-1">
                            <label className="text-[10px] font-bold text-[#2E5C8A] uppercase">Deadline</label>
                            <input type="datetime-local" className="w-full p-3 bg-[#F8FAFC] border border-[#DBEAFE] rounded-lg focus:ring-2 focus:ring-[#3B82F6] outline-none" 
                                value={formData.endDate} onChange={(e) => setFormData({...formData, endDate: e.target.value})} required />
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label className="text-[10px] font-bold text-[#2E5C8A] uppercase">Venue / Remote Link</label>
                        <input type="text" className="w-full p-3 bg-[#F8FAFC] border border-[#DBEAFE] rounded-lg focus:ring-2 focus:ring-[#3B82F6] outline-none" 
                            placeholder="Main Auditorium / Zoom" value={formData.venue} onChange={(e) => setFormData({...formData, venue: e.target.value})} required />
                    </div>

                    <button type="submit" className="w-full py-4 bg-gradient-to-r from-[#2563EB] to-[#3B82F6] text-white font-black uppercase tracking-widest rounded-lg shadow-[0_4px_14px_0_rgba(37,99,235,0.4)] hover:shadow-[0_6px_20px_0_rgba(37,99,235,0.5)] transition-all transform hover:-translate-y-1">
                        Broadcast to Students 📢
                    </button>
                </form>
            </div>
        </div>
    );
};

export default CreateEvent;