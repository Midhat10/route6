import { createContext } from "react";

type valueType = {
  user: null | string;
  signin: (newUser: string | null, cb: () => void) => void;
  signout: (cb: () => void) => void;
};
export const AuthContext = createContext<valueType | null>(null);
