import React, { useState, useEffect } from "react";
import { auth, provider } from "../firebaseConfig";
import { signInWithPopup, signOut, onAuthStateChanged } from "firebase/auth";

const Login = ({ setUser, setToken }) => {
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    console.log("Setting up Firebase auth state listener");
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      console.log("Auth state changed:", user);
      if (user) {
        setUser(user);
        try {
          const token = await user.getIdToken();
          setToken(token);
          console.log("User token set");
        } catch (tokenError) {
          console.error("Error getting token:", tokenError);
        }
      } else {
        setUser(null);
        setToken(null);
        console.log("User logged out, state cleared");
      }
    });

    return () => {
      console.log("Cleaning up Firebase auth state listener");
      unsubscribe();
    };
  }, [setUser, setToken]);

  const handleLogin = async () => {
    setLoading(true);
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      setUser(user);
      try {
        const token = await user.getIdToken();
        setToken(token);
        console.log("Login successful, token set");
      } catch (tokenError) {
        console.error("Error getting token after login:", tokenError);
      }
    } catch (error) {
      console.error("Login failed:", error);
    }
    setLoading(false);
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      console.log("Logout successful");
      // No need to manually clear user/token here, onAuthStateChanged handles it
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <div>
      {!auth.currentUser ? (
        <button onClick={handleLogin} className="btn-primary" disabled={loading}>
          {loading ? "Signing in..." : "Sign In with Google"}
        </button>
      ) : (
        <button onClick={handleLogout} className="btn-primary">
          Logout
        </button>
      )}
    </div>
  );
};

export default Login;
