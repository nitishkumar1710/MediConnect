import { useMemo, useState } from "react";

import AuthContext from "./authContext";

function getStoredAuth() {
  const storedUser = localStorage.getItem("user");
  const storedToken = localStorage.getItem("token");

  if (!storedUser || !storedToken) {
    return { user: null, token: null };
  }

  try {
    return {
      user: JSON.parse(storedUser),
      token: storedToken,
    };
  } catch {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    return { user: null, token: null };
  }
}

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(getStoredAuth);

  const login = (userData, token) => {
    const patient = userData?.patient || userData;
    const authToken = token || userData?.token;

    if (!patient || !authToken) {
      throw new Error("Login response did not include patient and token");
    }

    localStorage.setItem("user", JSON.stringify(patient));
    localStorage.setItem("token", authToken);
    setAuth({ user: patient, token: authToken });
  };

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setAuth({ user: null, token: null });
  };

  const value = useMemo(
    () => ({
      user: auth.user,
      token: auth.token,
      isAuthenticated: Boolean(auth.user && auth.token),
      login,
      logout,
    }),
    [auth]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
