import { createContext, useState } from 'react';

export const AppContext = createContext();

export function AppProvider({ children }) {
  const [userXP, setUserXP] = useState(120);
  const [userLevel, setUserLevel] = useState(3);
  const [potions, setPotions] = useState(2);
  const [userRole, setUserRole] = useState('user');

  const addXP = (amount) => {
    const newXP = userXP + amount;
    setUserXP(newXP);

    if (newXP >= userLevel * 100) {
      setUserLevel(userLevel + 1);
    }
  };

  return (
    <AppContext.Provider value={{
      userXP,
      userLevel,
      potions,
      userRole,
      setUserRole,
      addXP,
    }}>
      {children}
    </AppContext.Provider>
  );
}
