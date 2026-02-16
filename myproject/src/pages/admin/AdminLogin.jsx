import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ADMIN_USERS } from "../../utils/adminUsers";

const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const user = ADMIN_USERS.find(u => u.email === email && u.password === password);
    if(!user) return alert("Invalid credentials");
    localStorage.setItem("adminUser", JSON.stringify(user));
    navigate("/admin/events");
  };

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center font-mono relative overflow-hidden">
      {/* Background Radial Glow */}
      <div className="absolute w-[800px] h-[800px] bg-[#2563EB] opacity-10 blur-[150px] rounded-full"></div>
      
      <div className="relative z-10 w-full max-w-md p-10 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl shadow-2xl">
        <div className="text-center mb-10">
          <div className="inline-block px-3 py-1 bg-[#2563EB]/20 text-[#60A5FA] text-[10px] rounded mb-4 font-bold border border-[#2563EB]/30">SECURE_ACCESS</div>
          <h2 className="text-3xl font-black text-white uppercase tracking-tighter italic">Admin_Portal</h2>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Administrator_Email</label>
            <input type="email" placeholder="admin@nexus.core" value={email} onChange={e=>setEmail(e.target.value)}
              className="w-full p-4 bg-black/40 border border-white/10 text-white rounded-xl focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] outline-none transition-all" required />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Access_Key</label>
            <input type="password" placeholder="••••••••" value={password} onChange={e=>setPassword(e.target.value)}
              className="w-full p-4 bg-black/40 border border-white/10 text-white rounded-xl focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] outline-none transition-all" required />
          </div>
          <button type="submit" className="w-full py-4 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-black uppercase tracking-[0.2em] rounded-xl shadow-[0_0_20px_rgba(37,99,235,0.4)] transition-all transform active:scale-95">
            Authorize_Entry
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;