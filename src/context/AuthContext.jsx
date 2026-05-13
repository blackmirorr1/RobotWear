import React, { createContext, useState, useContext, useEffect } from 'react';
import { authAPI } from '../services/api';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(localStorage.getItem('token'));

  const getLang = () => localStorage.getItem('language') || 'ar';

  useEffect(() => {
    const loadUser = async () => {
      const storedToken = localStorage.getItem('token');
      const storedUser = localStorage.getItem('user');
      
      if (storedToken && storedUser) {
        setToken(storedToken);
        setUser(JSON.parse(storedUser));
        
        try {
          const response = await authAPI.getMe();
          setUser(response.data);
          localStorage.setItem('user', JSON.stringify(response.data));
        } catch (error) {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          setToken(null);
          setUser(null);
        }
      }
      setLoading(false);
    };
    
    loadUser();
  }, []);

  const login = async (emailOrUsername, password) => {
    try {
      const currentLang = getLang();
      const response = await authAPI.login({ 
        username: emailOrUsername, 
        email: emailOrUsername, 
        password 
      });
      
      const { token: newToken, user: userData } = response.data;
      
      localStorage.setItem('token', newToken);
      localStorage.setItem('user', JSON.stringify(userData));
      
      setToken(newToken);
      setUser(userData);
      
      const welcomeMsg = currentLang === 'ar' ? `مرحباً بك ${userData.username}! 🎉` : `Welcome ${userData.username}! 🎉`;
      toast.success(welcomeMsg);
      return true;
    } catch (error) {
      const currentLang = getLang();
      const errorMsg = error.response?.data?.error || (currentLang === 'ar' ? 'فشل تسجيل الدخول' : 'Login failed');
      toast.error(errorMsg);
      return false;
    }
  };

  const register = async (userData) => {
    try {
      const currentLang = getLang();
      const payload = {
        username: userData.name ? userData.name.replace(' ', '_').lower() : '',
        email: userData.email,
        password: userData.password,
        password2: userData.password2 || userData.confirmPassword
      };

      const response = await authAPI.register(payload);
      const { token: newToken, user: newUser } = response.data;
      
      localStorage.setItem('token', newToken);
      localStorage.setItem('user', JSON.stringify(newUser));
      
      setToken(newToken);
      setUser(newUser);
      
      const registerSuccessMsg = currentLang === 'ar' ? 'تم إنشاء الحساب بنجاح! 🚀' : 'Account created successfully! 🚀';
      toast.success(registerSuccessMsg);
      return true;
    } catch (error) {
      const currentLang = getLang();
      const errors = error.response?.data?.error || error.response?.data;
      let errorMsg = currentLang === 'ar' ? 'فشل إنشاء الحساب' : 'Registration failed';
      
      if (errors && typeof errors === 'object') {
        const firstKey = Object.keys(errors)[0];
        errorMsg = `${firstKey}: ${errors[firstKey][0] || errors[firstKey]}`;
      }
      
      toast.error(errorMsg);
      return false;
    }
  };

  const logout = async () => {
    try {
      await authAPI.logout();
    } catch (error) {
      // Ignore
    }
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
    
    const currentLang = getLang();
    const logoutMsg = currentLang === 'ar' ? 'تم تسجيل الخروج بنجاح' : 'Logged out successfully';
    toast.success(logoutMsg);
  };

  const updateUser = (updatedData) => {
    const newUser = { ...user, ...updatedData };
    localStorage.setItem('user', JSON.stringify(newUser));
    setUser(newUser);
  };

  const value = {
    user,
    token,
    loading,
    login,
    register,
    logout,
    updateUser,
    isAuthenticated: !!user,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
