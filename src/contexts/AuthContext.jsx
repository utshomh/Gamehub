import { use, useState, createContext } from "react";

const AuthContext = createContext({
  user: null,
  isLoading: true,
  // eslint-disable-next-line no-unused-vars
  login: (user) => {},
  logout: () => {},
});

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const auth = use(AuthContext);
  if (!auth) {
    throw new Error("useAuth is only usable inside the AuthProvider");
  }
  return auth;
};

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const login = (user) => {
    console.log(user);
    setUser(user);
    setIsLoading(false);
  };

  const logout = () => {};

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
