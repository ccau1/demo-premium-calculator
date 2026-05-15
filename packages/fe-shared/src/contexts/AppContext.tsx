import React, { createContext, useContext, useState, ReactNode } from 'react';

interface AppState {
  user: { id: string; name: string } | null;
}

interface AppContextValue extends AppState {
  setUser: (user: AppState['user']) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AppState['user']>(null);

  return (
    <AppContext.Provider value={{ user, setUser }}>
      {children}
    </AppContext.Provider>
  );
};

function useAppContext(): AppContextValue {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}

export { AppContext, AppProvider, useAppContext };
