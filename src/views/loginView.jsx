import React, { useState, useEffect } from 'react';
import { auth, provider } from '../firebaseConfig.js'; 
import { signInWithPopup, signOut } from "firebase/auth";



export default function LoginView(props) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Set up a listener for changes in the authentication state
    const unsubscribe = auth.onAuthStateChanged((authUser) => {
      setUser(authUser);
    });

    // Clean up the listener when the component is unmounted
    return () => {
      unsubscribe();
    };
  }, []);

  const loginACB = () => {
    try{
    if (auth.currentUser) {
      // If the user is already logged in, sign out
      signOut(auth);
    } else {
      // If the user is not logged in, sign in with Google
      signInWithPopup(auth, provider);
    }
  }
  catch (error) {
    console.error("Authentication error:", error.message);
  }
  };
  

  return (
    <div className="loginButtonContainer">
      <button className="loginButton" onClick={loginACB}>
        {auth.currentUser ? 'Log Out' : 'Log In'}
        <div className="infoBoxLogin">
          <p className="infoTextLogin">
            {auth.currentUser
              ? 'You are currently logged in. You can now save texts to your profile page.'
              : 'Log in to access additional features and personalized content.The Google login page will open in a new tab.'}
          </p>
        </div>
      </button>
    </div>
  );
}