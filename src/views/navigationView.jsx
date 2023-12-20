import React, { useState, useEffect } from 'react';
import '/src/style.css'; 
import timesavertube from '/src/logo.png';
import { auth, provider } from '../firebaseConfig.js'; 
import { signInWithPopup, signOut } from "firebase/auth";


function NavigationView(props) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn] = useState(false);
  const [inputText, setInputText] = useState("");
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

  function aboutACB() {
    window.location.hash = '/about';
  }

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const handleInputChangeACB = (e) => {
    setInputText(e.target.value);
    props.searchTextEvent(e.target.value);
  };

  const searchNowACB = () => {
    // Run the API function HERE!!
  };
  

  const options = (
    <div className="dropdown-menu">
        <a href={isLoggedIn ? "#/saved" : "#/"} className="homeButton">
        {isLoggedIn ? "Saved" : "Home"}
        </a>      
        <a href="#/about" className="aboutButton">
        About
        </a>     
        <button className="loginButton" onClick={loginACB}>
            {auth.currentUser ? 'Log Out' : 'Log In'}
        </button>
    </div>
  );



  return (

    <div className="navigation-container">
      <div className="logo-and-search-container">
        <div className="smallLogoContainer">
          <img src={timesavertube} alt="TimesaverTube Logo" className="smallLogo" />
        </div>
        <div className="smallSearchBar">
          <div className="searchBarContent">
            <input
              className="Bar"
              onChange={handleInputChangeACB}
              value={inputText}
              placeholder="Enter video URL..."
            />
          </div>
          <div className="startButton">
            <button className="button" onClick={searchNowACB}>
              Start
            </button>
          </div>
        </div>
      </div>

      <div className="dropdown-container">
        <button onClick={toggleDropdown} className="dropdown-button">
          Options
        </button>
        {isOpen && <div className="dropdown-menu">{options}</div>}
      </div>
    </div>
  );
}


export default NavigationView;