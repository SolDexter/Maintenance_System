"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode';
import Cookies from 'js-cookie';
import api from '../lib/api';
import { useRouter } from 'next/navigation';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Check for existing token on mount
    const token = Cookies.get('token');
    if (token) {
      try {
        const decoded = jwtDecode(token);
        // The .NET backend uses standard ClaimTypes.Role, which in the decoded JWT looks like:
        // "http://schemas.microsoft.com/ws/2008/06/identity/claims/role"
        const roleKey = "http://schemas.microsoft.com/ws/2008/06/identity/claims/role";
        const emailKey = "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress";
        
        setUser({
          email: decoded[emailKey] || decoded.email,
          role: decoded[roleKey] || decoded.role,
        });
      } catch (err) {
        console.error("Invalid token", err);
        Cookies.remove('token');
      }
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      const { data } = await api.post('/auth/login', { email, password });
      if (data.token) {
        Cookies.set('token', data.token, { expires: 1 }); // 1 day expiry
        const decoded = jwtDecode(data.token);
        
        const roleKey = "http://schemas.microsoft.com/ws/2008/06/identity/claims/role";
        const emailKey = "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress";
        
        const userRole = decoded[roleKey] || decoded.role;
        setUser({
          email: decoded[emailKey] || decoded.email,
          role: userRole,
        });

        // Redirect based on role
        if (userRole === 'Student') router.push('/student/dashboard');
        else if (userRole === 'Admin') router.push('/admin/dashboard');
        else if (userRole === 'Technician') router.push('/technician/dashboard');
        else router.push('/');
        
        return { success: true };
      }
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Login failed' 
      };
    }
  };

  const logout = () => {
    Cookies.remove('token');
    setUser(null);
    router.push('/');
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
