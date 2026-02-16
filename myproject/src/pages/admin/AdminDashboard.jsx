import React, { useEffect, useState } from 'react';
import axios from 'axios';

const AdminDashboard = () => {
    const [events, setEvents] = useState([]);
    const [selectedEvent, setSelectedEvent] = useState(null);
    const [attendees, setAttendees] = useState([]);

    useEffect(() => { fetchEvents(); }, []);

    const fetchEvents = () => {
        axios.get('http://localhost:5000/api/events/all').then(res => setEvents(res.data));
    };

    const fetchAttendees = async (eventId, eventTitle) => {
        const res = await axios.get(`http://localhost:5000/api/events/attendees/${eventId}`);
        setAttendees(res.data);
        setSelectedEvent(eventTitle);
    };

    return (
        <div className="min-h-screen bg-[#F0F7FF] p-8">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Event List */}
                <div className="lg:col-span-1 space-y-4">
                    <h2 className="text-xl font-black text-[#1E3A8A] mb-6 flex items-center gap-2">
                        <span className="w-2 h-8 bg-[#2563EB] rounded-full"></span> ACTIVE_MISSIONS
                    </h2>
                    {events.map(ev => (
                        <div key={ev._id} onClick={() => fetchAttendees(ev._id, ev.title)}
                            className={`p-6 rounded-2xl cursor-pointer border transition-all ${selectedEvent === ev.title ? 'bg-[#2563EB] text-white border-transparent shadow-lg' : 'bg-white border-[#DBEAFE] text-[#1E3A8A] hover:bg-[#E8F4FD]'}`}>
                            <h3 className="font-bold uppercase tracking-tight">{ev.title}</h3>
                            <p className={`text-xs mt-1 ${selectedEvent === ev.title ? 'text-blue-100' : 'text-[#2E5C8A]'}`}>{ev.venue}</p>
                        </div>
                    ))}
                </div>

                {/* Attendee Table */}
                <div className="lg:col-span-2 bg-white rounded-3xl border border-[#DBEAFE] shadow-sm overflow-hidden">
                    <div className="p-8 border-b border-[#DBEAFE] bg-[#F8FAFC]">
                        <h3 className="text-lg font-black text-[#1E3A8A]">{selectedEvent ? `LOG: ${selectedEvent}` : 'SELECT_MISSION'}</h3>
                    </div>
                    <div className="p-8">
                        {attendees.length > 0 ? (
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="text-[#3B82F6] text-[10px] font-black uppercase tracking-widest border-b border-[#DBEAFE]">
                                        <th className="pb-4">Operator_Name</th>
                                        <th className="pb-4">Dept_No</th>
                                        <th className="pb-4">Timestamp</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[#F0F7FF]">
                                    {attendees.map((student, i) => (
                                        <tr key={i} className="hover:bg-[#F0F7FF] transition-colors">
                                            <td className="py-4 font-bold text-[#1E3A8A]">{student.studentName}</td>
                                            <td className="py-4 text-[#2E5C8A] font-mono">{student.deptNo}</td>
                                            <td className="py-4 text-xs text-gray-400">{new Date(student.registeredAt).toLocaleDateString()}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        ) : (
                            <div className="text-center py-20 text-gray-300 italic">Standing by for selection...</div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};
export default AdminDashboard;