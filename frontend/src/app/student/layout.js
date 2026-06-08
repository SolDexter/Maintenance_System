"use client";

import { useAuth } from "../../context/AuthContext";
import { useRouter } from "next/navigation";
import { LogOut, Home, PlusCircle, Globe } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";

export default function StudentLayout({ children }) {
  const { user, loading, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && (!user || user.role !== "Student")) {
      router.push("/");
    }
  }, [user, loading, router]);

  if (loading || !user) return <div style={{ padding: "2rem", textAlign: "center" }}>Loading...</div>;

  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      {/* Navbar */}
      <nav className="glass-panel" style={{ borderRadius: 0, borderTop: 0, borderLeft: 0, borderRight: 0, display: "flex", justifyContent: "space-between", alignItems: "center", padding: "1rem 2rem", position: "sticky", top: 0, zIndex: 10 }}>
        <div style={{ fontWeight: 700, fontSize: "1.25rem", color: "var(--accent-primary)" }}>
          Student Portal
        </div>
        
        <div style={{ display: "flex", alignItems: "center", gap: "2rem" }}>
          <div style={{ display: "flex", gap: "1.5rem" }}>
            <Link href="/" className="btn-secondary" style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "var(--text-primary)", fontWeight: 500, padding: "0.5rem 1rem", textDecoration: "none" }}>
              <Globe size={18} /> Landing Page
            </Link>
            <Link href="/student/dashboard" style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "var(--text-primary)", fontWeight: 500 }}>
              <Home size={18} /> Dashboard
            </Link>
            <Link href="/student/create-ticket" style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "var(--text-primary)", fontWeight: 500 }}>
              <PlusCircle size={18} /> New Ticket
            </Link>
          </div>
          
          <div style={{ display: "flex", alignItems: "center", gap: "1rem", borderLeft: "1px solid var(--border-subtle)", paddingLeft: "1.5rem" }}>
            <div style={{ fontSize: "0.875rem", color: "var(--text-secondary)" }}>{user.email}</div>
            <button onClick={logout} className="btn-secondary" style={{ display: "flex", alignItems: "center", gap: "0.5rem", padding: "0.5rem 1rem" }}>
              <LogOut size={16} /> Logout
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="main-content">
        {children}
      </main>
    </div>
  );
}
