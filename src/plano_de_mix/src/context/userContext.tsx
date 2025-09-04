import { IUser } from "@/common/models/user";
import React, { createContext, useContext, useState, useEffect } from "react";
import { jwtDecode } from "jwt-decode"; // Corrigido para usar a importação correta
import { StorageStringItem } from "@/common/tools/storage";

interface UserContextType {
  user: IUser | null;
  login: (token: string) => void;
  logout: () => void;
  isAuthenticated: () => boolean;
}

const accessTokenStorageItem = new StorageStringItem("access-token", "local");

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<IUser | null>(null); //

  useEffect(() => {
    const storedToken = accessTokenStorageItem.get();
    if (storedToken) {
      try {
        const decodedToken = jwtDecode<IUser>(storedToken);
        setUser(decodedToken);
      } catch (error) {
        console.error("Error loading stored user:", error);
        accessTokenStorageItem.remove();
      }
    }
  }, []);

  const login = (token: string) => {
    const decodedToken = jwtDecode<IUser>(token);
    setUser(decodedToken);
  };

  const logout = () => {
    setUser(null);
    accessTokenStorageItem.remove();
  };

  const isAuthenticated = () => {
    return user !== null;
  };

  const contextValue: UserContextType = {
    user,
    login,
    logout,
    isAuthenticated,
  };

  return (
    <UserContext.Provider value={contextValue}>{children}</UserContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useUserContext = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error(
      "useUserContext must be used within a UserProvider. Please wrap your component tree with <UserProvider>"
    );
  }
  return context;
};
