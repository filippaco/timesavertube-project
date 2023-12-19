import React from 'react';
import { auth, provider } from '../firebaseConfig.js'; 
import { getAuth, signInWithPopup, signOut, GoogleAuthProvider } from "firebase/auth";


export default function LoginView(props) {
  function loginACB() {
    auth.currentUser ? signOut(auth) : signInWithPopup(auth, provider);
  }

  const handleAuthentication = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      // Perform any additional actions you want with the user object
      console.log("Logged in user:", user);
    } catch (error) {
      console.error("Authentication error:", error.message);
    }
  };

  return (
    <div className="loginButtonContainer">
      <button className="loginButton" onClick={loginACB}>
        {auth.currentUser ? 'Log Out' : 'Log In'}
      </button>
      {/*<button className="button" onClick={handleAuthentication}>
        Log In with Google
  </button>  removed this because we don't need two buttons */}
    </div>
  );
}
