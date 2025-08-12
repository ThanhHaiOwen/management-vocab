'use client';

import { createContext, useContext, useState } from 'react';

interface DemoUser {
  id: string;
  email: string;
}

interface DemoAuthContextType {
  user: DemoUser | null;
  session: any;
  loading: boolean;
  signOut: () => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string) => Promise<void>;
}

const DemoAuthContext = createContext<DemoAuthContextType>({
  user: null,
  session: null,
  loading: false,
  signOut: async () => {},
  signIn: async () => {},
  signUp: async () => {},
});

export const useDemoAuth = () => {
  const context = useContext(DemoAuthContext);
  if (!context) {
    throw new Error('useDemoAuth must be used within a DemoAuthProvider');
  }
  return context;
};

export default function DemoAuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<DemoUser | null>(null);
  const [loading, setLoading] = useState(false);

  const signIn = async (email: string, password: string) => {
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setUser({ id: '1', email });
    setLoading(false);
  };

  const signUp = async (email: string, password: string) => {
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setUser({ id: '1', email });
    setLoading(false);
  };

  const signOut = async () => {
    setUser(null);
  };

  const value = {
    user,
    session: user ? { user } : null,
    loading,
    signOut,
    signIn,
    signUp,
  };

  return (
    <DemoAuthContext.Provider value={value}>
      {children}
    </DemoAuthContext.Provider>
  );
}
