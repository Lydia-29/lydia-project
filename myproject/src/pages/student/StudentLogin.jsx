import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { STUDENT_USERS } from "../../utils/studentUsers";

const StudentLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const user = STUDENT_USERS.find(u => u.email === email && u.password === password);
    if (!user) return alert("Invalid credentials");
    localStorage.setItem("user", JSON.stringify({ ...user, studentId: user.studentId || user.deptNo, role: 'student' }));
    navigate("/student/dashboard");
  };

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center font-mono relative overflow-hidden">
      {/* Background Accents */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#3B82F6] opacity-5 blur-[120px]"></div>
      
      <div className="relative z-10 w-full max-w-md p-10 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl shadow-2xl">
        <div className="text-center mb-10">
          <div className="inline-block px-3 py-1 bg-[#10b981]/10 text-[#10b981] text-[10px] rounded mb-4 font-bold border border-[#10b981]/20">STUDENT_LINK_ACTIVE</div>
          <h2 className="text-3xl font-black text-white uppercase tracking-tighter italic">Operator_Login</h2>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <input type="email" placeholder="Institutional_Email" value={email} onChange={e=>setEmail(e.target.value)}
            className="w-full p-4 bg-black/40 border border-white/10 text-white rounded-xl focus:border-[#2563EB] outline-none transition-all placeholder:text-gray-600" required />
          <input type="password" placeholder="Passphrase" value={password} onChange={e=>setPassword(e.target.value)}
            className="w-full p-4 bg-black/40 border border-white/10 text-white rounded-xl focus:border-[#2563EB] outline-none transition-all placeholder:text-gray-600" required />
          <button type="submit" className="w-full py-4 bg-gradient-to-r from-[#2563EB] to-[#3B82F6] text-white font-black uppercase tracking-widest rounded-xl shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_30px_rgba(37,99,235,0.5)] transition-all">
            Establish_Uplink
          </button>
        </form>
      </div>
    </div>
  );
};

export default StudentLogin;