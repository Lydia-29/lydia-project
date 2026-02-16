import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [step, setStep] = useState(1);
    const [role, setRole] = useState(null);
    const [data, setData] = useState({ name: '', id: '', pass: '' });
    const navigate = useNavigate();

    const submit = (e) => {
        e.preventDefault();
        const userData = {
            name: data.name,
            studentId: role === 'admin' ? 'ADMIN' : data.id.toUpperCase(),
            deptNo: role === 'admin' ? 'ADMIN' : data.id.toUpperCase(),
            role: role
        };
        localStorage.setItem('user', JSON.stringify(userData));
        navigate(role === 'admin' ? '/admin/dashboard' : '/student/dashboard');
    };

    return (
        <div className="relative min-h-screen bg-[#F0F7FF] flex items-center justify-center overflow-hidden font-sans">
            {/* Background Radial Glow */}
            <div className="absolute top-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_rgba(74,144,226,0.15)_0%,_rgba(123,179,240,0.08)_50%,_transparent_100%)]"></div>
            
            <div className="relative z-10 w-full max-w-md p-10 bg-white border border-[#DBEAFE] rounded-3xl shadow-[0_4px_20px_-5px_rgba(51,78,172,0.2)]">
                {step === 1 ? (
                    <div className="text-center animate-in fade-in zoom-in duration-500">
                        <h2 className="text-3xl font-black text-[#1E3A8A] mb-8 uppercase tracking-tighter">Nexus_Portal</h2>
                        <div className="space-y-4">
                            <button onClick={() => { setRole('student'); setStep(2); }} 
                                className="w-full py-4 bg-white border-2 border-[#3B82F6] text-[#3B82F6] font-bold rounded-xl hover:bg-[#F0F7FF] transition-all">
                                STUDENT_ACCESS
                            </button>
                            <button onClick={() => { setRole('admin'); setStep(2); }} 
                                className="w-full py-4 bg-[#2563EB] text-white font-bold rounded-xl shadow-lg hover:bg-[#1D4ED8] transition-all">
                                ADMIN_CONSOLE
                            </button>
                        </div>
                    </div>
                ) : (
                    <form onSubmit={submit} className="space-y-6 animate-in slide-in-from-right duration-500">
                        <div className="text-center mb-6">
                            <span className="text-[10px] font-bold text-[#3B82F6] uppercase tracking-widest">Authentication Required</span>
                            <h2 className="text-2xl font-black text-[#1E3A8A]">{role?.toUpperCase()}_LOGIN</h2>
                        </div>
                        <input className="w-full bg-[#F8FAFC] border border-[#DBEAFE] p-4 rounded-xl focus:ring-2 focus:ring-[#3B82F6] outline-none" 
                            type="text" placeholder="Identity Name" onChange={e => setData({...data, name: e.target.value})} required />
                        <input className="w-full bg-[#F8FAFC] border border-[#DBEAFE] p-4 rounded-xl focus:ring-2 focus:ring-[#3B82F6] outline-none" 
                            type={role === 'student' ? "text" : "password"} 
                            placeholder={role === 'student' ? "Dept Number (e.g. 21-UCS-01)" : "Access Key"} 
                            onChange={e => role === 'student' ? setData({...data, id: e.target.value}) : setData({...data, pass: e.target.value})} required />
                        <button type="submit" className="w-full py-4 bg-gradient-to-r from-[#2563EB] to-[#3B82F6] text-white font-bold uppercase rounded-xl shadow-[0_4px_14px_0_rgba(37,99,235,0.4)]">
                            Confirm_Identity
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
};
export default Login;