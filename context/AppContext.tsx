
import React, { createContext, useContext, useState, useEffect } from 'react';
import { Token, Service } from '../types';
import { MOCK_SERVICES } from '../constants';

interface AppContextType {
  activeToken: Token | null;
  setActiveToken: (token: Token | null) => void;
  services: Service[];
  location: string;
  joinQueue: (service: Service) => void;
  leaveQueue: () => void;
  snoozeQueue: (mins: number) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeToken, setActiveToken] = useState<Token | null>(null);
  const [services] = useState<Service[]>(MOCK_SERVICES);
  const [location] = useState('Colombo, Sri Lanka');

  const joinQueue = (service: Service) => {
    const newToken: Token = {
      id: Math.random().toString(36).substr(2, 9),
      serviceId: service.id,
      serviceName: service.name,
      tokenNumber: `A-${Math.floor(Math.random() * 100) + 1}`,
      counter: '03',
      queuePosition: Math.floor(Math.random() * 20) + 5,
      estWaitMinutes: service.waitDuration,
      status: 'Waiting',
      joinedAt: new Date(),
    };
    setActiveToken(newToken);
  };

  const leaveQueue = () => {
    if (confirm('Are you sure you want to leave the queue?')) {
      setActiveToken(null);
    }
  };

  const snoozeQueue = (mins: number) => {
    if (activeToken) {
      setActiveToken({
        ...activeToken,
        estWaitMinutes: activeToken.estWaitMinutes + mins,
        queuePosition: activeToken.queuePosition + 2,
      });
    }
  };

  // Simulate queue movement
  useEffect(() => {
    if (!activeToken) return;

    const interval = setInterval(() => {
      setActiveToken(prev => {
        if (!prev) return null;
        if (prev.queuePosition <= 1) {
            return { ...prev, queuePosition: 0, status: 'Your Turn', estWaitMinutes: 0 };
        }
        if (prev.queuePosition <= 3) {
            return { ...prev, queuePosition: prev.queuePosition - 1, status: 'Checking In', estWaitMinutes: 2 };
        }
        return {
          ...prev,
          queuePosition: prev.queuePosition - 1,
          estWaitMinutes: Math.max(0, prev.estWaitMinutes - 2)
        };
      });
    }, 15000); // Move every 15 seconds for demo

    return () => clearInterval(interval);
  }, [activeToken?.id]);

  return (
    <AppContext.Provider value={{
      activeToken,
      setActiveToken,
      services,
      location,
      joinQueue,
      leaveQueue,
      snoozeQueue,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within AppProvider');
  return context;
};
