import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const MyEvents = () => {
    const navigate = useNavigate();
    const [myEvents, setMyEvents] = useState([]);
    const [selectedEvent, setSelectedEvent] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchRegistrations();
    }, []);

    const fetchRegistrations = async () => {
        setLoading(true);
        try {
            const user = JSON.parse(localStorage.getItem('user'));
            const res = await axios.get(`http://localhost:5000/api/events/my-events/${encodeURIComponent(user?.studentId)}`);
            setMyEvents(res.data);
        } catch (err) { console.error(err); } 
        finally { setLoading(false); }
    };

    const handleCancel = async (regId) => {
        if (window.confirm("⚠️ IRREVERSIBLE ACTION: Terminate this mission log?")) {
            try {
                await axios.delete(`http://localhost:5000/api/events/cancel/${regId}`);
                fetchRegistrations();
            } catch (err) { alert("Action Failed"); }
        }
    };

    return (
        <div className="min-h-screen bg-[#F0F7FF] p-8">
            <div className="max-w-6xl mx-auto">
                <div className="flex justify-between items-center mb-12">
                    <button onClick={() => navigate('/student/dashboard')} className="text-[#2563EB] font-bold flex items-center gap-2">
                        ← HUB_RETURN
                    </button>
                    <div className="text-center">
                        <h2 className="text-3xl font-black text-[#1E3A8A] tracking-tighter uppercase">Mission_Logs</h2>
                        <p className="text-[10px] text-[#214 32% 40%] tracking-[4px]">ACTIVE_CAREER_DEPLOYMENTS</p>
                    </div>
                    <div className="w-24"></div>
                </div>

                {loading ? (
                    <div className="flex justify-center items-center h-64 text-[#3B82F6] font-bold animate-pulse tracking-widest">
                        DECRYPTING_DATA...
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {myEvents.map(reg => (
                            <div key={reg._id} className="bg-white p-6 rounded-2xl shadow-lg border-l-4 border-[#2563EB] relative group hover:-translate-y-1 transition-transform">
                                <span className="text-[10px] text-[#16a34a] font-black tracking-widest">[ ACTIVE_MISSION ]</span>
                                <h3 className="text-xl font-bold text-[#1E3A8A] mt-2 mb-6">{reg.displayTitle}</h3>
                                
                                <div className="flex flex-col gap-3">
                                    <button 
                                        className="w-full py-2 bg-[#F0F7FF] text-[#2563EB] border border-[#DBEAFE] rounded font-bold text-xs hover:bg-[#DBEAFE] transition-colors"
                                        onClick={() => setSelectedEvent(reg.eventId)}
                                    >
                                        ACCESS_DATA
                                    </button>
                                    <button 
                                        className="w-full py-2 bg-red-50 text-red-600 rounded font-bold text-xs hover:bg-red-100 transition-colors"
                                        onClick={() => handleCancel(reg._id)}
                                    >
                                        TERMINATE_CONTRACT
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Details Modal */}
            {selectedEvent && (
                <div className="fixed inset-0 bg-[#214 32% 17%]/80 backdrop-blur-md flex items-center justify-center p-4 z-50">
                    <div className="bg-white w-full max-w-lg rounded-2xl p-8 border-t-8 border-[#3B82F6] animate-in zoom-in duration-300">
                        <h2 className="text-2xl font-bold text-[#1E3A8A] mb-4">{selectedEvent.title}</h2>
                        <div className="bg-[#F8FAFC] p-6 rounded-xl space-y-4">
                            <p className="text-sm"><strong className="text-[#3B82F6] mr-2">MISSION:</strong> {selectedEvent.description}</p>
                            <p className="text-sm"><strong className="text-[#3B82F6] mr-2">SECTOR:</strong> {selectedEvent.venue}</p>
                            <p className="text-sm"><strong className="text-[#3B82F6] mr-2">MIN_REQ:</strong> {selectedEvent.minCgpa} CGPA</p>
                        </div>
                        <button 
                            className="w-full mt-6 py-3 bg-[#1E3A8A] text-white font-bold rounded-lg"
                            onClick={() => setSelectedEvent(null)}
                        >
                            CLOSE_LOG
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MyEvents;