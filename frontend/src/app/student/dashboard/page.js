"use client";

import { useEffect, useState } from "react";
import api from "../../../lib/api";
import { Loader2, Plus, AlertCircle, FileText } from "lucide-react";
import Link from "next/link";

export default function StudentDashboard() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchTickets();
  }, []);

  const fetchTickets = async () => {
    try {
      const { data } = await api.get('/tickets');
      setTickets(data);
    } catch (err) {
      setError("Failed to load your tickets. Please try again.");
    } finally {
      setLoading(false);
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

  if (loading) return <div style={{ display: "flex", justifyContent: "center", padding: "4rem" }}><Loader2 className="animate-spin" size={32} color="var(--accent-primary)" /></div>;

  return (
    <div className="animate-fade-in">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
        <div>
          <h1 style={{ fontSize: "2rem", fontWeight: 700 }}>My Tickets</h1>
          <p style={{ color: "var(--text-muted)" }}>View and track the status of your reported issues.</p>
        </div>
        <Link href="/student/create-ticket" className="btn-primary" style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <Plus size={18} /> Report Issue
        </Link>
      </div>

      {error && (
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", background: "rgba(239, 68, 68, 0.1)", color: "#EF4444", padding: "1rem", borderRadius: "8px", marginBottom: "2rem" }}>
          <AlertCircle size={20} /> {error}
        </div>
      )}

      {tickets.length === 0 && !error ? (
        <div className="glass-panel" style={{ textAlign: "center", padding: "4rem 2rem", display: "flex", flexDirection: "column", alignItems: "center", gap: "1rem" }}>
          <div style={{ background: "rgba(255, 255, 255, 0.05)", padding: "1rem", borderRadius: "50%" }}>
            <FileText size={32} color="var(--text-muted)" />
          </div>
          <div>
            <h3 style={{ fontSize: "1.25rem", fontWeight: 600, marginBottom: "0.5rem" }}>No tickets found</h3>
            <p style={{ color: "var(--text-muted)" }}>You haven't reported any maintenance issues yet.</p>
          </div>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))", gap: "1.5rem" }}>
          {tickets.map((ticket, i) => (
            <div key={ticket.ticketId} className="glass-panel animate-fade-in" style={{ padding: "1.5rem", display: "flex", flexDirection: "column", gap: "1rem", animationDelay: `${i * 100}ms` }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <h3 style={{ fontSize: "1.125rem", fontWeight: 600, color: "var(--text-primary)" }}>{ticket.title}</h3>
                <span className={`status-badge ${getStatusBadgeClass(ticket.status)}`}>
                  {ticket.status}
                </span>
              </div>
              
              <p style={{ color: "var(--text-secondary)", fontSize: "0.875rem", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                {ticket.description}
              </p>
              
              <div style={{ marginTop: "auto", paddingTop: "1rem", borderTop: "1px solid var(--border-subtle)", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "0.875rem" }}>
                <div style={{ color: "var(--text-muted)" }}>
                  <span style={{ fontWeight: 500, color: "var(--text-primary)" }}>{getCategoryName(ticket.category)}</span> • Room {ticket.roomNumber}
                </div>
                <div style={{ color: "var(--text-muted)" }}>
                  {new Date(ticket.createdAt).toLocaleDateString()}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
