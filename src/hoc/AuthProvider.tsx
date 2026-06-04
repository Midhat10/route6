import { useCallback, useMemo, useState, type PropsWithChildren } from "react";
import { AuthContext } from "../components/AuthContext";

export const AuthProvider = ({ children }: PropsWithChildren) => {
  const [user, setUser] = useState<null | string>(null);

  const signout = useCallback((cb: () => void) => {
    setUser(null);
    cb();
  }, []);
  const signin = useCallback((newUser: null | string, cb: () => void) => {
    setUser(newUser);
    cb();
  }, []);
  const value = useMemo(
    () => ({
      user,
      signin,
      signout,
    }),
    [user, signin, signout],
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
