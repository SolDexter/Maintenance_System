"use client";

import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { ArrowRight, Loader2, Menu, X, PlusSquare, Clock, Eye, EyeOff } from "lucide-react";

export default function Home() {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [matricNumber, setMatricNumber] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      if (isLogin) {
        const result = await login(email, password);
        if (!result.success) {
          setError(result.message);
        }
      } else {
        const response = await fetch("http://localhost:5011/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password, fullName, matricNumber }),
        });
        const data = await response.json();
        
        if (!response.ok) {
          setError(data.message || "Registration failed");
        } else {
          await login(email, password);
        }
      }
    } catch (err) {
      setError(`Error: ${err.message || "Network error"}`);
      console.error("Auth error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const openAuthModal = () => {
    setIsMobileMenuOpen(false);
    setIsAuthModalOpen(true);
  };

  return (
    <div style={{ minHeight: "100vh", position: "relative", overflow: "hidden", color: "#fff", isolation: "isolate" }}>
      
      {/* Background Image Setup */}
      <div style={{
        position: "absolute",
        top: 0, left: 0, right: 0, bottom: 0,
        backgroundImage: "url('/bg.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        zIndex: -2
      }} />
      <div style={{
        position: "absolute",
        top: 0, left: 0, right: 0, bottom: 0,
        background: "linear-gradient(90deg, rgba(10,10,15,0.95) 0%, rgba(10,10,15,0.4) 40%, rgba(10,10,15,0.2) 60%, rgba(10,10,15,0.85) 100%)",
        zIndex: -1
      }} />

      {/* Navbar */}
      <nav className="nav-container">
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", fontSize: "1.5rem", fontWeight: 700, letterSpacing: "-0.5px", zIndex: 50 }}>
          <div style={{ width: "32px", height: "32px", background: "#fff", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: "16px", height: "16px", background: "var(--bg-base)", borderRadius: "4px" }} />
          </div>
          Maintenance.sys
        </div>
        
        <div className="desktop-nav">
          <div style={{ display: "flex", gap: "2.5rem", marginRight: "2.5rem", fontWeight: 500, fontSize: "0.95rem" }}>
            <a href="#" className="nav-link">Features</a>
            <a href="#" className="nav-link">How it Works</a>
            <a href="#" className="nav-link">About</a>
            <a href="#" className="nav-link">Support</a>
          </div>
          <button onClick={openAuthModal} className="nav-btn">
            Sign In / Register
          </button>
        </div>

        <button className="mobile-menu-btn" onClick={() => setIsMobileMenuOpen(true)}>
          <Menu size={28} color="#fff" />
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="mobile-menu-overlay animate-fade-in">
          <button className="close-menu-btn" onClick={() => setIsMobileMenuOpen(false)}>
            <X size={32} color="#fff" />
          </button>
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", alignItems: "center", marginTop: "12vh", width: "100%" }}>
            
            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", alignItems: "center", marginBottom: "2rem", fontSize: "1.25rem", fontWeight: 500 }}>
              <a href="#" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>Features</a>
              <a href="#" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>How it Works</a>
              <a href="#" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>About</a>
              <a href="#" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>Support</a>
            </div>

            <button onClick={openAuthModal} className="mobile-nav-btn">
              Sign In
            </button>
            <button onClick={() => { setIsLogin(false); openAuthModal(); }} className="mobile-nav-btn" style={{ background: "rgba(255,255,255,0.1)", color: "#fff" }}>
              Create Account
            </button>
          </div>
        </div>
      )}

      {/* Hero Content */}
      <div className="hero-container">
        
        {/* Left Side */}
        <div className="hero-left">
          <h1 className="hero-heading">
            Report & Track<br />Maintenance Issues
          </h1>
          
          <p className="hero-subtext">
            A centralized platform for residents to log, track, and get maintenance issues fixed seamlessly across campus.
          </p>

          <button onClick={openAuthModal} className="cta-btn">
            Get Started
          </button>
        </div>

        {/* Right Side Stats */}
        <div className="hero-right">
          <div className="stat-block">
            <PlusSquare size={28} style={{ color: "rgba(255,255,255,0.8)", marginBottom: "0.5rem" }} />
            <div className="stat-title">Expert Technicians</div>
            <div className="stat-subtitle">On Standby</div>
          </div>
          
          <div className="stat-block">
            <Clock size={28} style={{ color: "rgba(255,255,255,0.8)", marginBottom: "0.5rem" }} />
            <div className="stat-title">24/7 Support</div>
            <div className="stat-subtitle">Always Available</div>
          </div>
        </div>
      </div>

      {/* Auth Modal Overlay */}
      {isAuthModalOpen && (
        <div className="auth-overlay">
          <div className="auth-card-premium animate-fade-in">
            
            <button onClick={() => setIsAuthModalOpen(false)} className="close-premium-btn">
              <X size={20} />
            </button>
            
            <h3 className="auth-premium-title">
              {isLogin ? "Welcome back" : "Create account"}
            </h3>
            <p className="auth-premium-subtitle">
              {isLogin ? "Sign in to your account" : "Register to start reporting issues"}
            </p>

            <form onSubmit={handleSubmit} className="auth-premium-form">
              {!isLogin && (
                <>
                  <div className="premium-input-wrapper">
                    <span className="premium-input-label">Full Name</span>
                    <input type="text" required value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="John Doe" className="premium-input" />
                  </div>
                  <div className="premium-input-wrapper">
                    <span className="premium-input-label">Matric Number</span>
                    <input type="text" required value={matricNumber} onChange={(e) => setMatricNumber(e.target.value)} placeholder="RUN/CS/20/000" className="premium-input" />
                  </div>
                </>
              )}
              
              <div className="premium-input-wrapper">
                <span className="premium-input-label">Email</span>
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="student@redeemers.edu.ng" className="premium-input" />
              </div>
              
              <div className="premium-input-wrapper">
                <span className="premium-input-label">Password</span>
                <input type={showPassword ? "text" : "password"} required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="premium-input" style={{ paddingRight: "5.5rem" }} />
                
                <button type="button" onClick={() => setShowPassword(!showPassword)} style={{ position: "absolute", right: "3.5rem", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "rgba(255,255,255,0.4)", display: "flex", alignItems: "center", justifyContent: "center", transition: "color 0.2s" }} onMouseOver={(e) => e.currentTarget.style.color = "#fff"} onMouseOut={(e) => e.currentTarget.style.color = "rgba(255,255,255,0.4)"}>
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>

                {/* Submit button placed inside the last input */}
                <button type="submit" disabled={isLoading} className="premium-submit-circle">
                  {isLoading ? <Loader2 size={18} className="animate-spin" color="#000" /> : <ArrowRight size={18} color="#000" />}
                </button>
              </div>

              {error && <div className="premium-error">{error}</div>}
            </form>

            <div className="premium-divider">
              <span>OR</span>
            </div>

            <button type="button" className="premium-social-btn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M22.56 12.25C22.56 11.47 22.49 10.72 22.36 10H12V14.26H17.92C17.67 15.63 16.89 16.79 15.72 17.57V20.34H19.28C21.36 18.42 22.56 15.6 22.56 12.25Z" fill="#4285F4"/>
                <path d="M12 23C14.97 23 17.46 22.01 19.28 20.34L15.72 17.57C14.74 18.23 13.48 18.63 12 18.63C9.13 18.63 6.7 16.69 5.82 14.1H2.15V16.94C3.96 20.53 7.69 23 12 23Z" fill="#34A853"/>
                <path d="M5.82 14.1C5.59 13.43 5.46 12.73 5.46 12C5.46 11.27 5.59 10.57 5.82 9.9V7.06H2.15C1.41 8.53 1 10.21 1 12C1 13.79 1.41 15.47 2.15 16.94L5.82 14.1Z" fill="#FBBC05"/>
                <path d="M12 5.38C13.62 5.38 15.06 5.94 16.21 7.02L19.35 3.88C17.46 2.12 14.97 1 12 1C7.69 1 3.96 3.47 2.15 7.06L5.82 9.9C6.7 7.31 9.13 5.38 12 5.38Z" fill="#EA4335"/>
              </svg>
              Continue with Google
              <div className="social-arrow"><ArrowRight size={14} /></div>
            </button>

            <div className="premium-footer">
              {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
              <button onClick={() => { setIsLogin(!isLogin); setError(""); }}>
                {isLogin ? "Sign up" : "Sign in"}
              </button>
            </div>
          </div>
        </div>
      )}
      
      <style dangerouslySetInnerHTML={{__html: `
        /* Base Nav Styles */
        .nav-container { display: flex; justify-content: space-between; align-items: center; padding: 2.5rem 4rem; position: relative; z-index: 20; }
        .desktop-nav { display: flex; align-items: center; }
        .nav-link { color: rgba(255,255,255,0.7); text-decoration: none; transition: color 0.2s; }
        .nav-link:hover { color: #fff; }
        .nav-btn { padding: 0.75rem 1.5rem; border-radius: 99px; background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.05); color: #fff; font-weight: 500; backdrop-filter: blur(10px); transition: all 0.3s; cursor: pointer; }
        .nav-btn:hover { background: rgba(255,255,255,0.2); }
        .mobile-menu-btn { display: none; background: transparent; border: none; cursor: pointer; z-index: 60; }
        
        /* Mobile Menu */
        .mobile-menu-overlay { position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(10,10,15,0.98); z-index: 50; display: flex; flex-direction: column; align-items: center; }
        .close-menu-btn { position: absolute; top: 2.5rem; right: 2rem; background: transparent; border: none; cursor: pointer; }
        .mobile-nav-link { color: rgba(255,255,255,0.9); text-decoration: none; transition: color 0.2s; }
        .mobile-nav-link:hover { color: var(--accent-secondary); }
        .mobile-nav-btn { background: #fff; color: #000; padding: 1rem 3rem; border-radius: 99px; font-size: 1.125rem; font-weight: 600; border: none; cursor: pointer; width: 80vw; max-width: 300px; }

        /* Hero Layout */
        .hero-container { display: flex; justify-content: space-between; align-items: center; padding: 0 4rem; height: calc(100vh - 120px); position: relative; z-index: 10; }
        .hero-left { max-width: 600px; }
        .hero-heading { font-size: 4.5rem; font-weight: 700; line-height: 1.1; margin-bottom: 1.5rem; letter-spacing: -1px; }
        .hero-subtext { color: rgba(255,255,255,0.7); font-size: 1.125rem; line-height: 1.6; max-width: 450px; margin-bottom: 2.5rem; }
        .cta-btn { background: #fff; color: #000; padding: 1rem 2rem; border-radius: 99px; font-weight: 600; font-size: 1rem; transition: transform 0.2s; border: none; cursor: pointer; }
        .cta-btn:hover { transform: scale(1.05); }

        .hero-right { display: flex; flex-direction: column; gap: 3rem; padding-right: 4rem; }
        .stat-block { display: flex; flex-direction: column; gap: 0.5rem; }
        .stat-title { font-size: 1.25rem; font-weight: 600; }
        .stat-subtitle { color: rgba(255,255,255,0.6); font-size: 0.875rem; }

        /* Premium Auth Modal */
        .auth-overlay { position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0,0,0,0.8); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); z-index: 100; display: flex; align-items: center; justify-content: center; padding: 1rem; }
        
        .auth-card-premium { position: relative; width: 100%; max-width: 420px; padding: 3.5rem 2.5rem; background: rgba(25, 25, 28, 0.6); border-radius: 20px; border: 1px solid rgba(255,255,255,0.06); box-shadow: 0 30px 60px rgba(0,0,0,0.5); overflow: hidden; }
        
        .close-premium-btn { position: absolute; top: 1.5rem; right: 1.5rem; color: rgba(255,255,255,0.4); background: transparent; border: none; cursor: pointer; z-index: 10; transition: color 0.2s; }
        .close-premium-btn:hover { color: #fff; }
        
        .auth-premium-title { position: relative; z-index: 1; font-size: 1.75rem; font-weight: 600; text-align: center; margin-bottom: 0.5rem; color: #fff; letter-spacing: -0.5px; }
        .auth-premium-subtitle { position: relative; z-index: 1; text-align: center; color: rgba(255,255,255,0.5); font-size: 0.9rem; margin-bottom: 2.5rem; }
        
        .auth-premium-form { position: relative; z-index: 1; display: flex; flex-direction: column; gap: 1rem; }
        
        .premium-input-wrapper { position: relative; width: 100%; display: flex; flex-direction: column; background: rgba(15, 15, 18, 0.8); border-radius: 12px; border: 1px solid rgba(255,255,255,0.03); padding: 0.5rem 1rem; transition: border-color 0.2s; }
        .premium-input-wrapper:focus-within { border-color: rgba(255,255,255,0.15); box-shadow: none; outline: none; }
        
        .premium-input-label { font-size: 0.75rem; color: rgba(255,255,255,0.4); font-weight: 500; margin-bottom: 0.25rem; }
        .premium-input { width: 100%; background: transparent !important; border: none !important; color: #fff; font-size: 1rem; outline: none !important; box-shadow: none !important; padding: 0.25rem 0; }
        .premium-input:focus { background: transparent !important; border: none !important; outline: none !important; box-shadow: none !important; }
        .premium-input::placeholder { color: rgba(255,255,255,0.2); }
        
        .premium-submit-circle { position: absolute; right: 0.75rem; top: 50%; transform: translateY(-50%); width: 36px; height: 36px; border-radius: 50%; background: #fff; border: none; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: transform 0.2s, opacity 0.2s; }
        .premium-submit-circle:hover { transform: translateY(-50%) scale(1.05); }
        .premium-submit-circle:disabled { opacity: 0.7; cursor: not-allowed; }
        
        .premium-error { color: #EF4444; font-size: 0.875rem; text-align: center; margin-top: 0.5rem; }
        
        .premium-divider { position: relative; z-index: 1; display: flex; align-items: center; text-align: center; margin: 2rem 0; color: rgba(255,255,255,0.3); font-size: 0.75rem; font-weight: 500; }
        .premium-divider::before, .premium-divider::after { content: ''; flex: 1; border-bottom: 1px solid rgba(255,255,255,0.1); }
        .premium-divider span { padding: 0 1rem; }
        
        .premium-social-btn { position: relative; z-index: 1; width: 100%; display: flex; align-items: center; gap: 1rem; background: rgba(15, 15, 18, 0.8); border: 1px solid rgba(255,255,255,0.03); padding: 1rem 1.25rem; border-radius: 16px; color: rgba(255,255,255,0.7); font-size: 0.95rem; font-weight: 500; cursor: pointer; transition: all 0.2s; }
        .premium-social-btn:hover { background: rgba(255,255,255,0.05); color: #fff; }
        .social-arrow { margin-left: auto; width: 24px; height: 24px; border-radius: 50%; background: rgba(255,255,255,0.05); display: flex; align-items: center; justify-content: center; color: rgba(255,255,255,0.4); }
        
        .premium-footer { position: relative; z-index: 1; margin-top: 2.5rem; text-align: center; font-size: 0.85rem; color: rgba(255,255,255,0.4); }
        .premium-footer button { background: none; border: none; color: #4facfe; font-weight: 600; cursor: pointer; padding-left: 0.25rem; font-size: 0.85rem; }
        .premium-footer button:hover { text-decoration: underline; }

        /* Mobile Responsiveness */
        @media (max-width: 1024px) {
          .nav-container { padding: 2rem; }
          .hero-container { padding: 0 2rem; }
          .hero-heading { font-size: 3.5rem; }
          .hero-right { padding-right: 0; }
        }

        @media (max-width: 768px) {
          .desktop-nav { display: none; }
          .mobile-menu-btn { display: flex; }
          
          .nav-container { padding: 1.5rem; }
          .hero-container { flex-direction: column; justify-content: center; padding: 0 1.5rem; height: auto; margin-top: 2rem; gap: 4rem; text-align: center; }
          .hero-left { display: flex; flex-direction: column; align-items: center; }
          .hero-heading { font-size: 2.75rem; margin-bottom: 1rem; }
          .hero-subtext { font-size: 1rem; }
          
          .hero-right { flex-direction: row; justify-content: space-around; width: 100%; padding-bottom: 4rem; }
          .stat-block { align-items: center; }
          .stat-title { font-size: 1.125rem; }
          
          .auth-card-premium { padding: 2.5rem 1.5rem; border-radius: 24px; }
        }

        @media (max-width: 480px) {
          .hero-heading { font-size: 2.25rem; }
          .hero-right { flex-direction: column; gap: 2rem; }
        }
      `}} />
    </div>
  );
}
