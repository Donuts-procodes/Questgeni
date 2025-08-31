import React, { useState } from "react";
import { auth, provider } from "../firebaseConfig";
import { signInWithPopup, signOut } from "firebase/auth";

const Login = ({ setUser, setToken }) => {
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      const token = await user.getIdToken();
      setUser(user);
      setToken(token);
    } catch (error) {
      console.error("Login failed:", error);
    }
    setLoading(false);
  };

  const handleLogout = async () => {
    await signOut(auth);
    setUser(null);
    setToken(null);
  };

  return (
    <div>
      {auth.currentUser ? (
        <button onClick={handleLogout} className="btn px-4 py-2 rounded bg-softCoral text-darkGreen">
          Logout
        </button>
      ) : (
        <button
          onClick={handleLogin}
          className="btn px-4 py-2 rounded bg-softCoral text-darkGreen"
          disabled={loading}
        >
          {loading ? "Signing in..." : "Sign In with Google"}
        </button>
      )}
    </div>
  );
};

export default Login;
