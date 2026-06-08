"use client";

import { useEffect, useState } from "react";
import api from "../../../lib/api";
import { Loader2, AlertCircle, Clock, UserPlus, CheckCircle2 } from "lucide-react";

export default function AdminDashboard() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  
  // Assignment Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTicketId, setSelectedTicketId] = useState(null);
  const [technicianId, setTechnicianId] = useState("");
  const [assigning, setAssigning] = useState(false);

  useEffect(() => {
    fetchTickets();
  }, []);

  const fetchTickets = async () => {
    try {
      const { data } = await api.get('/tickets');
      setTickets(data);
    } catch (err) {
      setError("Failed to load tickets. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleAssign = async (e) => {
    e.preventDefault();
    if (!technicianId) return;
    
    setAssigning(true);
    try {
      await api.put(`/tickets/${selectedTicketId}/assign`, { technicianId: parseInt(technicianId) });
      setIsModalOpen(false);
      fetchTickets(); // Refresh list
    } catch (err) {
      alert("Failed to assign ticket: " + (err.response?.data?.message || err.message));
    } finally {
      setAssigning(false);
    }
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case "Pending": return "status-pending";
      case "Assigned": return "status-assigned";
      case "Resolved": return "status-resolved";
      case "Closed": return "status-closed";
      default: return "status-pending";
    }
  };

  const getCategoryName = (categoryId) => {
    const categories = ["Plumbing", "Electrical", "Carpentry", "IT/Network", "Other"];
    return categories[categoryId] || "Unknown";
  };

  if (loading) return <div style={{ display: "flex", justifyContent: "center", padding: "4rem" }}><Loader2 className="animate-spin" size={32} color="var(--accent-secondary)" /></div>;

  const pendingCount = tickets.filter(t => t.status === "Pending").length;
  const assignedCount = tickets.filter(t => t.status === "Assigned").length;

  return (
    <div className="animate-fade-in">
      <div style={{ marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "2rem", fontWeight: 700 }}>Ticket Overview</h1>
        <p style={{ color: "var(--text-muted)" }}>Manage all campus maintenance requests.</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1rem", marginBottom: "2rem" }}>
        <div className="glass-panel" style={{ padding: "1.5rem", display: "flex", alignItems: "center", gap: "1rem" }}>
          <div style={{ background: "var(--status-pending-bg)", padding: "1rem", borderRadius: "12px", color: "var(--status-pending)" }}>
            <Clock size={24} />
          </div>
          <div>
            <div style={{ fontSize: "2rem", fontWeight: 700, lineHeight: 1 }}>{pendingCount}</div>
            <div style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>Pending</div>
          </div>
        </div>
        <div className="glass-panel" style={{ padding: "1.5rem", display: "flex", alignItems: "center", gap: "1rem" }}>
          <div style={{ background: "var(--status-assigned-bg)", padding: "1rem", borderRadius: "12px", color: "var(--status-assigned)" }}>
            <UserPlus size={24} />
          </div>
          <div>
            <div style={{ fontSize: "2rem", fontWeight: 700, lineHeight: 1 }}>{assignedCount}</div>
            <div style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>Assigned</div>
          </div>
        </div>
        <div className="glass-panel" style={{ padding: "1.5rem", display: "flex", alignItems: "center", gap: "1rem" }}>
          <div style={{ background: "var(--status-resolved-bg)", padding: "1rem", borderRadius: "12px", color: "var(--status-resolved)" }}>
            <CheckCircle2 size={24} />
          </div>
          <div>
            <div style={{ fontSize: "2rem", fontWeight: 700, lineHeight: 1 }}>{tickets.length - pendingCount - assignedCount}</div>
            <div style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>Completed</div>
          </div>
        </div>
      </div>

      {error && (
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", background: "rgba(239, 68, 68, 0.1)", color: "#EF4444", padding: "1rem", borderRadius: "8px", marginBottom: "2rem" }}>
          <AlertCircle size={20} /> {error}
        </div>
      )}

      <div className="glass-panel" style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
          <thead>
            <tr style={{ borderBottom: "1px solid var(--border-subtle)", color: "var(--text-secondary)", fontSize: "0.875rem" }}>
              <th style={{ padding: "1rem 1.5rem", fontWeight: 500 }}>ID</th>
              <th style={{ padding: "1rem 1.5rem", fontWeight: 500 }}>Title</th>
              <th style={{ padding: "1rem 1.5rem", fontWeight: 500 }}>Location</th>
              <th style={{ padding: "1rem 1.5rem", fontWeight: 500 }}>Category</th>
              <th style={{ padding: "1rem 1.5rem", fontWeight: 500 }}>Status</th>
              <th style={{ padding: "1rem 1.5rem", fontWeight: 500 }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {tickets.map(ticket => (
              <tr key={ticket.ticketId} style={{ borderBottom: "1px solid rgba(255,255,255,0.05)", transition: "background 0.2s" }} className="table-row">
                <td style={{ padding: "1rem 1.5rem", color: "var(--text-muted)" }}>#{ticket.ticketId}</td>
                <td style={{ padding: "1rem 1.5rem", fontWeight: 500 }}>{ticket.title}</td>
                <td style={{ padding: "1rem 1.5rem", color: "var(--text-secondary)" }}>Room {ticket.roomNumber}</td>
                <td style={{ padding: "1rem 1.5rem" }}>{getCategoryName(ticket.category)}</td>
                <td style={{ padding: "1rem 1.5rem" }}>
                  <span className={`status-badge ${getStatusBadgeClass(ticket.status)}`}>{ticket.status}</span>
                </td>
                <td style={{ padding: "1rem 1.5rem" }}>
                  {ticket.status === "Pending" ? (
                    <button 
                      onClick={() => { setSelectedTicketId(ticket.ticketId); setIsModalOpen(true); }}
                      className="btn-primary" 
                      style={{ padding: "0.4rem 1rem", fontSize: "0.875rem" }}
                    >
                      Assign
                    </button>
                  ) : (
                    <span style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>
                      {ticket.technician?.fullName || "Assigned"}
                    </span>
                  )}
                </td>
              </tr>
            ))}
            {tickets.length === 0 && (
              <tr>
                <td colSpan="6" style={{ padding: "3rem", textAlign: "center", color: "var(--text-muted)" }}>No tickets available.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Assignment Modal */}
      {isModalOpen && (
        <div style={{ position: "fixed", top: 0, left: 0, width: "100vw", height: "100vh", background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100 }}>
          <div className="glass-panel animate-fade-in" style={{ padding: "2rem", width: "100%", maxWidth: "450px", background: "var(--bg-base)" }}>
            <h2 style={{ fontSize: "1.5rem", fontWeight: 700, marginBottom: "1.5rem" }}>Assign Technician</h2>
            <form onSubmit={handleAssign} style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                <label style={{ fontSize: "0.875rem", color: "var(--text-secondary)" }}>Enter Technician ID</label>
                {/* In a real app, this would be a dropdown of active technicians fetched from an endpoint */}
                <input type="number" required value={technicianId} onChange={(e) => setTechnicianId(e.target.value)} placeholder="e.g. 5" />
              </div>
              <div style={{ display: "flex", justifyContent: "flex-end", gap: "1rem", marginTop: "1rem" }}>
                <button type="button" onClick={() => setIsModalOpen(false)} className="btn-secondary">Cancel</button>
                <button type="submit" disabled={assigning} className="btn-primary" style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  {assigning && <Loader2 size={16} className="animate-spin" />} Assign Ticket
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <style dangerouslySetInnerHTML={{__html: `
        .table-row:hover { background: rgba(255,255,255,0.02); }
      `}} />
    </div>
  );
}
