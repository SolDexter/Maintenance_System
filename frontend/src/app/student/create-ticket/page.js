"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import api from "../../../lib/api";
import { ArrowLeft, Loader2, UploadCloud } from "lucide-react";
import Link from "next/link";

export default function CreateTicket() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  
  // Form State
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [hostel, setHostel] = useState(0); // Enum mapping
  const [roomNumber, setRoomNumber] = useState("");
  const [category, setCategory] = useState(0); // Enum mapping
  const [imageFile, setImageFile] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("description", description);
      formData.append("hostel", hostel);
      formData.append("roomNumber", roomNumber);
      formData.append("category", category);
      if (imageFile) {
        formData.append("image", imageFile);
      }

      await api.post('/tickets', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      router.push('/student/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create ticket. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in" style={{ maxWidth: "800px", margin: "0 auto" }}>
      <div style={{ marginBottom: "2rem" }}>
        <Link href="/student/dashboard" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", color: "var(--text-muted)", marginBottom: "1rem" }}>
          <ArrowLeft size={16} /> Back to Dashboard
        </Link>
        <h1 style={{ fontSize: "2rem", fontWeight: 700 }}>Report an Issue</h1>
        <p style={{ color: "var(--text-muted)" }}>Provide details about the maintenance problem.</p>
      </div>

      <div className="glass-panel" style={{ padding: "2.5rem" }}>
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            <label style={{ fontSize: "0.875rem", fontWeight: 500, color: "var(--text-secondary)" }}>Title</label>
            <input type="text" required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="E.g., Leaking pipe in the bathroom" />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <label style={{ fontSize: "0.875rem", fontWeight: 500, color: "var(--text-secondary)" }}>Hostel</label>
              <select value={hostel} onChange={(e) => setHostel(Number(e.target.value))} required>
                <option value={0}>Joshua Hall</option>
                <option value={1}>Queen Esther Hall</option>
                <option value={2}>Prophet Moses Hall</option>
                <option value={3}>Deborah Hall</option>
                <option value={4}>Extension Boys Hostel</option>
                <option value={5}>Extension Girls Hostel</option>
              </select>
            </div>
            
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <label style={{ fontSize: "0.875rem", fontWeight: 500, color: "var(--text-secondary)" }}>Room Number</label>
              <input type="text" required value={roomNumber} onChange={(e) => setRoomNumber(e.target.value)} placeholder="E.g., A204" />
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            <label style={{ fontSize: "0.875rem", fontWeight: 500, color: "var(--text-secondary)" }}>Category</label>
            <select value={category} onChange={(e) => setCategory(Number(e.target.value))} required>
              <option value={0}>Plumbing</option>
              <option value={1}>Electrical</option>
              <option value={2}>Carpentry</option>
              <option value={3}>IT / Network</option>
              <option value={4}>Other</option>
            </select>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            <label style={{ fontSize: "0.875rem", fontWeight: 500, color: "var(--text-secondary)" }}>Description</label>
            <textarea required value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Describe the issue in detail..." rows={4} style={{ resize: "vertical" }} />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            <label style={{ fontSize: "0.875rem", fontWeight: 500, color: "var(--text-secondary)" }}>Photo Evidence (Optional)</label>
            <div style={{ border: "2px dashed var(--border-subtle)", borderRadius: "var(--radius-md)", padding: "2rem", textAlign: "center", background: "rgba(0,0,0,0.1)", cursor: "pointer", transition: "all 0.2s" }} onClick={() => document.getElementById("imageInput").click()} className="hover-border-primary">
              <UploadCloud size={32} color="var(--text-muted)" style={{ margin: "0 auto 1rem" }} />
              <div style={{ color: "var(--text-primary)", fontWeight: 500, marginBottom: "0.25rem" }}>Click to upload an image</div>
              <div style={{ fontSize: "0.875rem", color: "var(--text-muted)" }}>JPG, PNG up to 5MB</div>
              <input type="file" id="imageInput" accept="image/*" style={{ display: "none" }} onChange={(e) => setImageFile(e.target.files[0])} />
            </div>
            {imageFile && <div style={{ fontSize: "0.875rem", color: "var(--accent-secondary)", marginTop: "0.5rem" }}>Selected: {imageFile.name}</div>}
          </div>

          {error && <div style={{ color: "#EF4444", fontSize: "0.875rem", padding: "0.75rem", background: "rgba(239,68,68,0.1)", borderRadius: "8px" }}>{error}</div>}

          <div style={{ display: "flex", justifyContent: "flex-end", gap: "1rem", marginTop: "1rem", borderTop: "1px solid var(--border-subtle)", paddingTop: "1.5rem" }}>
            <Link href="/student/dashboard" className="btn-secondary">Cancel</Link>
            <button type="submit" className="btn-primary" disabled={loading} style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              {loading && <Loader2 size={16} className="animate-spin" />} Submit Ticket
            </button>
          </div>
        </form>
      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        .hover-border-primary:hover { border-color: var(--accent-primary) !important; background: rgba(94, 106, 210, 0.05) !important; }
      `}} />
    </div>
  );
}
