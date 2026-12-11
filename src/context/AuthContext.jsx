import React, { createContext, useContext, useState } from 'react';
import usersSeed from '../data/user.json';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(usersSeed);
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem('vw_user');
      return saved ? JSON.parse(saved) : usersSeed[0];
    } catch {
      return usersSeed[0];
    }
  });
  const [authModalOpen, setAuthModalOpen] = useState(false);

  const login = (emailOrUsername, password) => {
    const found = users.find(
      (u) =>
        (u.email.toLowerCase() === emailOrUsername.toLowerCase() ||
          u.username.toLowerCase() === emailOrUsername.toLowerCase()) &&
        u.password === password
    );
    if (!found) return { ok: false, message: 'Email/tên đăng nhập hoặc mật khẩu không đúng.' };
    setCurrentUser(found);
    localStorage.setItem('vw_user', JSON.stringify(found));
    return { ok: true, user: found };
  };

  const socialLogin = (provider) => {
    const demoUser = {
      ...users[0],
      socialProvider: provider,
      fullName: `${users[0].fullName} (${provider})`,
    };
    setCurrentUser(demoUser);
    localStorage.setItem('vw_user', JSON.stringify(demoUser));
    return { ok: true, user: demoUser };
  };

  const register = (payload) => {
    const newUser = {
      id: `USR-${String(users.length + 1).padStart(3, '0')}`,
      username: payload.email.split('@')[0],
      email: payload.email,
      password: payload.password,
      fullName: payload.fullName,
      phone: payload.phone || '0900 000 000',
      role: payload.role || 'traveler',
      tier: 'Bronze Member',
      points: 500,
      nextTierPoints: 5000,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80',
      status: 'active',
      twoFactorEnabled: false,
      socialProvider: 'Email',
      city: 'Việt Nam',
      joinedDate: new Date().toISOString().slice(0, 10),
      savedTravelers: [],
      wishlist: [],
      notifications: [{ id: 'NTF-NEW', title: 'Chào mừng bạn nhận +500 điểm thưởng!', time: 'Vừa xong', read: false, type: 'promo' }],
    };
    setUsers((prev) => [...prev, newUser]);
    setCurrentUser(newUser);
    localStorage.setItem('vw_user', JSON.stringify(newUser));
    return { ok: true, user: newUser };
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('vw_user');
  };

  const toggleWishlist = (productId) => {
    if (!currentUser) return;
    const exists = currentUser.wishlist?.includes(productId);
    const updatedWishlist = exists
      ? currentUser.wishlist.filter((id) => id !== productId)
      : [...(currentUser.wishlist || []), productId];
    const updatedUser = { ...currentUser, wishlist: updatedWishlist };
    setCurrentUser(updatedUser);
    localStorage.setItem('vw_user', JSON.stringify(updatedUser));
  };

  const updateProfile = (patch) => {
    if (!currentUser) return;
    const updatedUser = { ...currentUser, ...patch };
    setCurrentUser(updatedUser);
    setUsers((prev) => prev.map((u) => (u.id === updatedUser.id ? updatedUser : u)));
    localStorage.setItem('vw_user', JSON.stringify(updatedUser));
  };

  return (
    <AuthContext.Provider
      value={{
        users,
        setUsers,
        currentUser,
        login,
        socialLogin,
        register,
        logout,
        toggleWishlist,
        updateProfile,
        authModalOpen,
        setAuthModalOpen,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
