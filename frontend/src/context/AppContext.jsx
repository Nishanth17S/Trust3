import { createContext, useContext, useState } from 'react';
import { donors, receivers, donations, transactions } from '../data/mockData';

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [role, setRole] = useState(null); // 'donor' | 'receiver' | 'admin'
  const [donationList, setDonationList] = useState(donations);
  const [transactionList, setTransactionList] = useState(transactions);
  const [notifications, setNotifications] = useState([
    { id: 'n1', message: 'New donation available near you!', read: false, time: '2 min ago' },
    { id: 'n2', message: 'Your donation was successfully picked up.', read: false, time: '1 hr ago' },
    { id: 'n3', message: 'Review request from Hope Shelter.', read: true, time: '3 hr ago' },
  ]);

  const login = (userId, userRole) => {
    const user =
      userRole === 'donor'
        ? donors.find((d) => d.id === userId)
        : userRole === 'receiver'
        ? receivers.find((r) => r.id === userId)
        : { id: 'admin', name: 'Admin', type: 'Administrator' };

    setCurrentUser(user || { id: userId, name: userId, type: userRole });
    setRole(userRole);
  };

  const logout = () => {
    setCurrentUser(null);
    setRole(null);
  };

  const addDonation = (donation) => {
    setDonationList((prev) => [...prev, { ...donation, id: `don${Date.now()}` }]);
  };

  const updateDonationStatus = (id, status) => {
    setDonationList((prev) =>
      prev.map((d) => (d.id === id ? { ...d, status } : d))
    );
  };

  const markNotificationRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const value = {
    currentUser,
    role,
    donations: donationList,
    transactions: transactionList,
    donors,
    receivers,
    notifications,
    login,
    logout,
    addDonation,
    updateDonationStatus,
    markNotificationRead,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};

export default AppContext;
