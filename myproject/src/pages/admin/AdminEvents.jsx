import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AdminEvents = () => {
  const [events, setEvents] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/events/all");
      setEvents(res.data);
    } catch (err) {
      console.error("Failed to fetch events");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this event?")) {
      try {
        await axios.delete(`http://localhost:5000/api/events/delete/${id}`);
        setEvents(events.filter((ev) => ev._id !== id));
        alert("Deleted successfully");
      } catch (err) {
        alert("Delete failed");
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#F0F7FF] p-8">
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-xl border border-[#DBEAFE] p-8">
        <div className="flex justify-between items-center mb-8 border-b border-[#DBEAFE] pb-6">
          <div>
            <h1 className="text-3xl font-black text-[#1E3A8A] tracking-tighter uppercase">Mission Control</h1>
            <p className="text-xs text-[#2E5C8A] font-medium mt-1">Manage active placement nodes and deployments.</p>
          </div>
          <button 
            onClick={() => navigate("/admin/create")} 
            className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white px-6 py-3 rounded-lg font-bold text-sm transition-all shadow-md"
          >
            + Create New Node
          </button>
        </div>

        <div className="overflow-hidden rounded-xl border border-[#DBEAFE]">
          <table className="w-full text-left">
            <thead className="bg-[#EFF6FF]">
              <tr className="text-[#1E40AF] text-[10px] uppercase font-black tracking-widest border-b border-[#DBEAFE]">
                <th className="p-4">Objective Title</th>
                <th className="p-4">Coordinates</th>
                <th className="p-4">Timeline</th>
                <th className="p-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DBEAFE]">
              {events.map((ev) => (
                <tr key={ev._id} className="hover:bg-[#F8FAFC] transition-colors">
                  <td className="p-4 font-bold text-[#1E3A8A]">{ev.title}</td>
                  <td className="p-4 text-[#2E5C8A] text-sm">{ev.venue}</td>
                  <td className="p-4 text-[#2E5C8A] text-sm">{new Date(ev.startTime).toLocaleDateString()}</td>
                  <td className="p-4 text-center">
                    <button 
                      onClick={() => handleDelete(ev._id)} 
                      className="bg-red-50 text-red-600 border border-red-200 px-4 py-2 rounded-md hover:bg-red-600 hover:text-white transition-all text-xs font-bold"
                    >
                      Terminate
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {events.length === 0 && (
            <div className="p-20 text-center text-gray-400 italic">No active missions found in the database.</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminEvents;