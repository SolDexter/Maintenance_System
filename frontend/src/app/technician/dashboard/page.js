"use client";

import { useEffect, useState } from "react";
import api from "../../../lib/api";
import { Loader2, AlertCircle, Wrench, CheckCircle2 } from "lucide-react";

export default function TechnicianDashboard() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    fetchTickets();
  }, []);

  const fetchTickets = async () => {
    try {
      const { data } = await api.get('/tickets');
      setTickets(data);
    } catch (err) {
      setError("Failed to load your assigned tasks.");
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (ticketId, newStatus) => {
    setUpdatingId(ticketId);
    try {
      await api.patch(`/tickets/${ticketId}/status`, { status: newStatus });
      fetchTickets(); // Refresh list to get updated status
    } catch (err) {
      alert("Failed to update status: " + (err.response?.data?.message || err.message));
    } finally {
      setUpdatingId(null);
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

  if (loading) return <div style={{ display: "flex", justifyContent: "center", padding: "4rem" }}><Loader2 className="animate-spin" size={32} color="var(--status-resolved)" /></div>;

  return (
    <div className="animate-fade-in">
      <div style={{ marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "2rem", fontWeight: 700 }}>Assigned Tasks</h1>
        <p style={{ color: "var(--text-muted)" }}>View and resolve your assigned maintenance issues.</p>
      </div>

      {error && (
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", background: "rgba(239, 68, 68, 0.1)", color: "#EF4444", padding: "1rem", borderRadius: "8px", marginBottom: "2rem" }}>
          <AlertCircle size={20} /> {error}
        </div>
      )}

      {tickets.length === 0 && !error ? (
        <div className="glass-panel" style={{ textAlign: "center", padding: "4rem 2rem", display: "flex", flexDirection: "column", alignItems: "center", gap: "1rem" }}>
          <div style={{ background: "rgba(255, 255, 255, 0.05)", padding: "1rem", borderRadius: "50%" }}>
            <CheckCircle2 size={32} color="var(--text-muted)" />
          </div>
          <div>
            <h3 style={{ fontSize: "1.25rem", fontWeight: 600, marginBottom: "0.5rem" }}>You're all caught up!</h3>
            <p style={{ color: "var(--text-muted)" }}>You have no assigned tasks at the moment.</p>
          </div>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          {tickets.map((ticket, i) => (
            <div key={ticket.ticketId} className="glass-panel animate-fade-in" style={{ padding: "1.5rem", display: "flex", gap: "2rem", animationDelay: `${i * 100}ms`, alignItems: "flex-start" }}>
              
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "0.5rem" }}>
                  <h3 style={{ fontSize: "1.25rem", fontWeight: 600 }}>{ticket.title}</h3>
                  <span className={`status-badge ${getStatusBadgeClass(ticket.status)}`}>{ticket.status}</span>
                </div>
                <p style={{ color: "var(--text-secondary)", marginBottom: "1.5rem" }}>{ticket.description}</p>
                
                <div style={{ display: "flex", gap: "2rem", fontSize: "0.875rem", color: "var(--text-muted)" }}>
                  <div><strong>Category:</strong> {getCategoryName(ticket.category)}</div>
                  <div><strong>Room:</strong> {ticket.roomNumber}</div>
                  <div><strong>Reported By:</strong> {ticket.student?.fullName || "Student"}</div>
                  <div><strong>Date:</strong> {new Date(ticket.createdAt).toLocaleDateString()}</div>
                </div>
              </div>

              <div style={{ minWidth: "150px", display: "flex", flexDirection: "column", gap: "0.75rem", borderLeft: "1px solid var(--border-subtle)", paddingLeft: "2rem" }}>
                <div style={{ fontSize: "0.875rem", fontWeight: 500, color: "var(--text-secondary)", marginBottom: "0.25rem" }}>Update Status</div>
                
                <button 
                  onClick={() => handleStatusUpdate(ticket.ticketId, "Resolved")}
                  disabled={ticket.status === "Resolved" || updatingId === ticket.ticketId}
                  className="btn-primary" 
                  style={{ padding: "0.5rem 1rem", fontSize: "0.875rem", background: ticket.status === "Resolved" ? "var(--status-resolved)" : "", opacity: ticket.status === "Resolved" ? 0.5 : 1 }}
                >
                  {updatingId === ticket.ticketId ? <Loader2 size={16} className="animate-spin" /> : "Mark Resolved"}
                </button>
              </div>

            </div>
          ))}
        </div>
      )}
    </div>
  );
}
