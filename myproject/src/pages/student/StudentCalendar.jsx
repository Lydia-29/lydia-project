import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import axios from 'axios';
import 'react-big-calendar/lib/css/react-big-calendar.css';

const localizer = momentLocalizer(moment);

const StudentCalendar = () => {
    const navigate = useNavigate();
    const [events, setEvents] = useState([]);
    const [myEventsCount, setMyEventsCount] = useState(0);
    const [showModal, setShowModal] = useState(false);
    const [selectedEvent, setSelectedEvent] = useState(null);
    const [regDetails, setRegDetails] = useState({ email: '', contact: '', cgpa: '' });
    const [isEditing, setIsEditing] = useState(false);
    
    // FIX 1: Navigation State
    const [viewDate, setViewDate] = useState(new Date());

    const storedUser = JSON.parse(localStorage.getItem('user'));

    useEffect(() => {
        fetchEvents();
        fetchMyRegistrations();
    }, []);

    const fetchEvents = () => {
        axios.get('http://localhost:5000/api/events/all').then(res => {
            setEvents(res.data.map(ev => ({
                id: ev._id,
                title: ev.title,
                start: new Date(ev.startTime),
                end: new Date(ev.startTime),
                deadline: new Date(ev.endDate).toLocaleString(),
                description: ev.description,
                venue: ev.venue,
                minCgpa: ev.minCgpa
            })));
        });
    };

    const fetchMyRegistrations = async () => {
        try {
            const res = await axios.get(`http://localhost:5000/api/events/my-events/${encodeURIComponent(storedUser?.studentId)}`);
            setMyEventsCount(res.data.length);
        } catch (err) { console.error(err); }
    };

    const CustomEvent = ({ event }) => (
        <div title={`DEADLINE: ${event.deadline}`} className="text-[10px] sm:text-xs">
            <span className="font-bold">{event.title}</span>
        </div>
    );

    // COMPREHENSIVE VALIDATION LOGIC
    const handleFinalRegister = async () => {
        const { email, contact, cgpa } = regDetails;
        
        // 1. Check for empty fields
        if (!email || !contact || !cgpa) {
            alert("⚠️ REQUIRED: All fields must be completed before registration.");
            return;
        }

        // 2. Email Validation (Regex)
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert("📧 INVALID_EMAIL: Please enter a valid institutional or personal email address.");
            return;
        }

        // 3. Contact Number Validation (10 Digits)
        const phoneRegex = /^[6-9]\d{9}$/;
        if (!phoneRegex.test(contact)) {
            alert("📱 INVALID_CONTACT: Please enter a valid 10-digit mobile number.");
            return;
        }

        // 4. CGPA Numeric & Range Validation
        const studentCgpa = parseFloat(cgpa);
        const requiredCgpa = parseFloat(selectedEvent.minCgpa);

        if (isNaN(studentCgpa) || studentCgpa < 0 || studentCgpa > 10) {
            alert("📊 INVALID_CGPA: CGPA must be a number between 0.00 and 10.00.");
            return;
        }

        // 5. Eligibility Validation (Against Admin Criteria)
        if (studentCgpa < requiredCgpa) {
            alert(`🚫 INELIGIBLE_STATUS: Your CGPA (${studentCgpa}) does not meet the minimum requirement (${requiredCgpa}) for this mission.`);
            return;
        }

        const payload = {
            eventId: selectedEvent.id,
            studentName: storedUser.name,
            studentId: storedUser.studentId,
            deptNo: storedUser.deptNo,
            email,
            contact,
            cgpa: studentCgpa
        };

        try {
            await axios.post('http://localhost:5000/api/events/register', payload);
            alert("✅ MISSION_REGISTERED: Your application has been logged successfully.");
            setShowModal(false);
            fetchMyRegistrations();
            setRegDetails({ email: '', contact: '', cgpa: '' }); // Reset form
        } catch (err) {
            alert(err.response?.data?.message || "Registration Failed");
        }
    };

    return (
        <div className="min-h-screen bg-[#F0F7FF] p-4 sm:p-8 font-sans">
            <div className="max-w-7xl mx-auto">
                {/* Header Area */}
                <div className="flex justify-between items-center mb-6 bg-white p-6 rounded-2xl border border-[#DBEAFE] shadow-sm">
                    <div>
                        <h2 className="text-xl font-black text-[#1E3A8A]">OPPORTUNITY_HUB</h2>
                        <p className="text-[#3B82F6] text-[10px] font-bold uppercase tracking-widest">Nexus Intelligence Grid</p>
                    </div>
                    <button onClick={() => navigate('/student/my-events')} className="bg-[#2563EB] text-white px-5 py-2.5 rounded-xl font-bold text-xs shadow-lg hover:bg-[#1D4ED8] transition-all">
                        MY_LOGS ({myEventsCount})
                    </button>
                </div>

                {/* Main Split Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                    {/* Left: Calendar */}
                    <div className="lg:col-span-3 bg-white p-6 rounded-3xl border border-[#DBEAFE] shadow-xl h-[650px]">
                        <Calendar
                            localizer={localizer}
                            events={events}
                            startAccessor="start"
                            endAccessor="end"
                            date={viewDate}
                            onNavigate={(date) => setViewDate(date)}
                            onSelectEvent={(ev) => setSelectedEvent(ev)}
                            components={{ event: CustomEvent }}
                            eventPropGetter={() => ({
                                style: { backgroundColor: '#2563EB', borderRadius: '6px', border: 'none' }
                            })}
                        />
                    </div>

                    {/* Right: Details Sidebar */}
                    <div className="lg:col-span-1 flex flex-col gap-4">
                        <div className="bg-white p-6 rounded-3xl border border-[#DBEAFE] shadow-lg flex-1 overflow-y-auto">
                            <h3 className="text-[#3B82F6] text-[10px] font-black uppercase tracking-widest mb-4">Mission_Intelligence</h3>
                            {selectedEvent ? (
                                <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                                    <div>
                                        <h4 className="text-xl font-black text-[#1E3A8A] leading-tight uppercase italic">{selectedEvent.title}</h4>
                                        <div className="mt-2 inline-block px-2 py-1 bg-red-50 text-red-600 text-[10px] font-bold rounded border border-red-100 uppercase">
                                            Ends: {selectedEvent.deadline}
                                        </div>
                                    </div>
                                    <div className="space-y-4">
                                        <div className="p-3 bg-[#F8FAFC] rounded-xl border border-[#DBEAFE]">
                                            <p className="text-[10px] font-bold text-[#3B82F6] uppercase mb-1">Coordinates</p>
                                            <p className="text-sm font-bold text-[#2E5C8A]">{selectedEvent.venue}</p>
                                        </div>
                                        <div className="p-3 bg-[#F8FAFC] rounded-xl border border-[#DBEAFE]">
                                            <p className="text-[10px] font-bold text-[#3B82F6] uppercase mb-1">Briefing</p>
                                            <p className="text-xs text-[#2E5C8A] leading-relaxed">{selectedEvent.description}</p>
                                        </div>
                                        <div className="p-3 bg-[#F8FAFC] rounded-xl border border-[#DBEAFE]">
                                            <p className="text-[10px] font-bold text-[#3B82F6] uppercase mb-1">Minimum_Requirement</p>
                                            <p className="text-sm font-bold text-[#2E5C8A]">{selectedEvent.minCgpa} CGPA</p>
                                        </div>
                                    </div>
                                    <button 
                                        onClick={() => setShowModal(true)}
                                        className="w-full py-4 bg-gradient-to-r from-[#2563EB] to-[#3B82F6] text-white font-black uppercase text-xs rounded-xl shadow-lg hover:scale-[1.02] transition-transform"
                                    >
                                        Initiate_Registration
                                    </button>
                                </div>
                            ) : (
                                <div className="h-full flex flex-col items-center justify-center text-center opacity-40">
                                    <div className="text-5xl mb-4">📡</div>
                                    <p className="text-xs font-bold text-[#2E5C8A] uppercase tracking-tighter">Standby...<br/>Select Mission for Data</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Registration Modal */}
            {showModal && selectedEvent && (
                <div className="fixed inset-0 bg-[#1E3A8A]/40 backdrop-blur-sm flex items-center justify-center p-4 z-50">
                    <div className="bg-white w-full max-w-lg rounded-3xl p-8 border border-[#DBEAFE] shadow-2xl animate-in zoom-in duration-200">
                        <div className="mb-6">
                            <span className="text-[10px] font-black text-[#3B82F6] uppercase tracking-widest bg-[#E8F4FD] px-2 py-1 rounded">Personnel_Enrollment</span>
                            <h3 className="text-2xl font-black text-[#1E3A8A] mt-2 uppercase italic">{selectedEvent.title}</h3>
                        </div>

                        <div className="space-y-4 mb-8">
                            {['Email', 'Contact', 'CGPA'].map((f) => (
                                <div key={f}>
                                    <label className="text-[10px] font-bold text-[#2E5C8A] uppercase ml-1">{f}</label>
                                    <input 
                                        type={f === 'CGPA' ? 'number' : 'text'}
                                        step={f === 'CGPA' ? '0.01' : undefined}
                                        disabled={!isEditing}
                                        placeholder={f === 'Contact' ? "10-digit number" : `Enter ${f}...`}
                                        value={regDetails[f.toLowerCase()]}
                                        className={`w-full p-4 bg-[#F8FAFC] border rounded-xl outline-none transition-all ${
                                            f === 'CGPA' && regDetails.cgpa && (parseFloat(regDetails.cgpa) < selectedEvent.minCgpa || parseFloat(regDetails.cgpa) > 10)
                                            ? 'border-red-400 text-red-600 bg-red-50' 
                                            : 'border-[#DBEAFE] text-[#1E3A8A] focus:ring-2 focus:ring-[#3B82F6]'
                                        } disabled:opacity-50`}
                                        onChange={(e) => setRegDetails({...regDetails, [f.toLowerCase()]: e.target.value})} 
                                    />
                                    {f === 'CGPA' && (
                                        <p className="text-[9px] mt-1 ml-1 font-bold text-[#3B82F6] uppercase">Min_Required: {selectedEvent.minCgpa}</p>
                                    )}
                                </div>
                            ))}
                        </div>

                        <div className="flex gap-4">
                            <button className="flex-1 py-3 text-[10px] font-black text-[#3B82F6] border-2 border-[#3B82F6] rounded-xl uppercase" onClick={() => setIsEditing(!isEditing)}>
                                {isEditing ? '[ Lock_Data ]' : '[ Edit_Data ]'}
                            </button>
                            <button className="flex-[2] py-3 text-[10px] font-black bg-[#2563EB] text-white rounded-xl shadow-lg uppercase" onClick={handleFinalRegister}>
                                Confirm_Registration
                            </button>
                            <button className="flex-1 py-3 text-[10px] font-black text-red-500 uppercase" onClick={() => { setShowModal(false); setIsEditing(false); }}>
                                [ Abort ]
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default StudentCalendar;