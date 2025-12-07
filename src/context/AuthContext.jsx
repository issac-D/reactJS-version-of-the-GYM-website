import { createContext, useState, useEffect, useContext } from 'react';
import api from '../services/api'; // The axios instance we made earlier
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // 1. Check LocalStorage on App Load
  useEffect(() => {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  // 2. Login Function
  const login = async (email, password) => {
    try {
      // Step A: Check Users
      const userRes = await api.get(`/users?email=${email}&password=${password}`);
      
      if (userRes.data.length > 0) {
        const userData = userRes.data[0];
        completeLogin(userData, '/user/dashboard');
        return { success: true };
      }

      // Step B: Check Admins (if not found in Users)
      const adminRes = await api.get(`/admins?email=${email}&password=${password}`);
      
      if (adminRes.data.length > 0) {
        const adminData = adminRes.data[0];
        completeLogin(adminData, '/admin/dashboard');
        return { success: true };
      }

      // Step C: Fail
      toast.error('Invalid Credentials');
      return { success: false };

    } catch (error) {
      console.error(error);
      toast.error('Server Error. Is JSON Server running?');
      return { success: false };
    }
  };

  // Helper to save state
  const completeLogin = (userData, redirectPath) => {
    setUser(userData);
    localStorage.setItem('currentUser', JSON.stringify(userData));
    toast.success(`Welcome back, ${userData.fullName.split(' ')[0]}!`);
    navigate(redirectPath);
  };

  // 3. Logout Function
  const logout = () => {
    setUser(null);
    localStorage.removeItem('currentUser');
    toast.info('Logged out successfully');
    navigate('/login');
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};