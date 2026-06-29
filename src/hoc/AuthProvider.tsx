import { createContext, useState } from "react";

type AuthValue = {
  user: string | null;
  signin: (newUser: string, cb: () => void) => void;
  signout: (cb: () => void) => void;
};

export const AuthContext = createContext<AuthValue | null>(null);

type AuthContext = {
  children: React.ReactNode;
};

function AuthProvider({ children }: AuthContext) {
  const [user, setUser] = useState(null);

  const signin = (newUser, cb) => {
    setUser(newUser);
    cb();
  };
  const signout = (cb) => {
    setUser(null);
    cb();
  };

  const value = { user, signin, signout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export default AuthProvider;
