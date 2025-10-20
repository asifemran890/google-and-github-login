import React from "react";
import { useState } from "react";

import {
  auth,
  provider,
  signInWithPopup,
  signOut,
} from "../firebase/Firebase.config";
// import { auth, provider, signInWithPopup } from "/firebase";

const Login = () => {
  const [user, setUser] = useState(null);

  const handleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      setUser(result.user);
    } catch (error) {
      console.error("Login Error:", error);
    }
  };
  const handleLogout = async () => {
    await signOut(auth);
    setUser(null);
  };
  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      {!user ? (
        <>
          <h2 className="py-5">Login with Google</h2>
          <button
            type="button"
            onClick={handleLogin}
            className="flex items-center justify-center gap-3 bg-white text-gray-800 px-5 py-2 rounded-lg w-full font-semibold hover:bg-gray-100 transition-colors cursor-pointer"
          >
            <img
              src="https://www.svgrepo.com/show/475656/google-color.svg"
              alt="google"
              className="w-5 h-5"
            />
            Continue with Google
          </button>
        </>
      ) : (
        <>
          <h2>Welcome, {user.displayName}</h2>
          <img
            src={user.photoURL}
            alt="User"
            style={{ borderRadius: "50%", width: "100px", height: "100px" }}
          />
          <p>{user.email}</p>
          <button
            onClick={handleLogout}
            style={{
              padding: "10px 20px",
              fontSize: "16px",
              background: "red",
              color: "#fff",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            Sign Out
          </button>
        </>
      )}
    </div>
  );
};

export default Login;
