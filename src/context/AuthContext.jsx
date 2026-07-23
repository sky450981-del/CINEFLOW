import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

const DEFAULT_USERS = [
  {
    id: 'u-admin',
    name: 'Admin Director',
    email: 'admin@cineverse.io',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
    isAdmin: true,
    joinedDate: 'Jan 2026'
  },
  {
    id: 'u-1',
    name: 'Sophia Chen',
    email: 'sophia@cineverse.io',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop',
    isAdmin: false,
    joinedDate: 'Feb 2026'
  },
  {
    id: 'u-2',
    name: 'Marcus Vance',
    email: 'marcus@cineverse.io',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
    isAdmin: false,
    joinedDate: 'Mar 2026'
  }
];

export const AuthProvider = ({ children }) => {
  // Theme state: 'dark' | 'light'
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('cineverse_theme') || 'dark';
    } catch {
      return 'dark';
    }
  });

  // Registered Users list
  const [registeredUsers, setRegisteredUsers] = useState(() => {
    try {
      const saved = localStorage.getItem('cineverse_registered_users');
      return saved ? JSON.parse(saved) : DEFAULT_USERS;
    } catch {
      return DEFAULT_USERS;
    }
  });

  // Logged in user session
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem('cineverse_user');
      return savedUser ? JSON.parse(savedUser) : DEFAULT_USERS[0]; // Default logged in as Admin for easy testing
    } catch {
      return DEFAULT_USERS[0];
    }
  });

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'signup'

  useEffect(() => {
    try {
      localStorage.setItem('cineverse_theme', theme);
      if (theme === 'light') {
        document.documentElement.classList.add('light');
        document.documentElement.classList.remove('dark');
      } else {
        document.documentElement.classList.add('dark');
        document.documentElement.classList.remove('light');
      }
    } catch (e) {
      console.error(e);
    }
  }, [theme]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('cineverse_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('cineverse_user');
    }
  }, [user]);

  useEffect(() => {
    try {
      localStorage.setItem('cineverse_registered_users', JSON.stringify(registeredUsers));
    } catch (e) {
      console.error(e);
    }
  }, [registeredUsers]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const login = (email, password) => {
    if (!email || !password) {
      return { success: false, message: 'Please fill in all fields' };
    }

    const existingUser = registeredUsers.find((u) => u.email.toLowerCase() === email.toLowerCase());

    if (existingUser) {
      setUser(existingUser);
    } else {
      // Auto-create user session
      const isAdminEmail = email.toLowerCase().includes('admin');
      const newUser = {
        id: `u-${Date.now()}`,
        name: email.split('@')[0],
        email,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
        isAdmin: isAdminEmail,
        joinedDate: 'Just now'
      };
      setRegisteredUsers((prev) => [newUser, ...prev]);
      setUser(newUser);
    }

    setIsAuthModalOpen(false);
    return { success: true };
  };

  const signup = (name, email, password, isAdmin = false) => {
    if (!name || !email || !password) {
      return { success: false, message: 'Please fill in all fields' };
    }

    const newUser = {
      id: `u-${Date.now()}`,
      name,
      email,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`,
      isAdmin: isAdmin || email.toLowerCase().includes('admin'),
      joinedDate: 'Just now'
    };

    setRegisteredUsers((prev) => [newUser, ...prev]);
    setUser(newUser);
    setIsAuthModalOpen(false);
    return { success: true };
  };

  const toggleUserAdminRole = (userId) => {
    setRegisteredUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, isAdmin: !u.isAdmin } : u))
    );
    if (user && user.id === userId) {
      setUser((prev) => ({ ...prev, isAdmin: !prev.isAdmin }));
    }
  };

  const updateUserProfile = (updates) => {
    setUser((prev) => {
      if (!prev) return null;
      const updated = { ...prev, ...updates };
      setRegisteredUsers((users) => users.map((u) => (u.id === prev.id ? updated : u)));
      return updated;
    });
  };

  const logout = () => {
    setUser(null);
  };

  const openAuthModal = (mode = 'login') => {
    setAuthMode(mode);
    setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        registeredUsers,
        theme,
        toggleTheme,
        login,
        signup,
        logout,
        updateUserProfile,
        toggleUserAdminRole,
        isAuthModalOpen,
        authMode,
        openAuthModal,
        closeAuthModal,
        setAuthMode
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
