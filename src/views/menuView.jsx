import React, { useState, useEffect } from 'react';
import { auth } from '../firebaseConfig.js'; 



function MenuView() {

    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    const isHomePage = window.location.hash === '#/';
    const isOptionsPage = window.location.hash === '#/options';
    const isAboutPage = window.location.hash === '#/about';
    const isProfilePage = window.location.hash === '#/profile';



    useEffect(() => {
      // Check the user's authentication status and update the state accordingly
      const unsubscribe = auth.onAuthStateChanged((user) => {
        setIsLoggedIn(!!user); // Set to true if user is logged in, false otherwise
      });
    
      return () => {
        unsubscribe();
      };
    }, []);


    
    const toggleDropdown = () => {
      setIsOpen(!isOpen);
    };


    const options = (
        <div className="dropdown-menu">
          {!isHomePage && (
          <a href="#/" className="homeButton">
            Home
          </a>
          )} 
          {!isOptionsPage && (
          <a href="#/options" className="optionsButton">
            Options
          </a>
          )}
          {!isProfilePage && isLoggedIn && (
          <a href="#/profile" className="profileButton">
            Profile
          </a>
          )}
          {!isAboutPage && (
          <a href="#/about" className="aboutButton">
            About
          </a>  
          )}   
        </div>
    )

    return (
    <div className="navigation-container">
        <div className="dropdown-container">
            <button onClick={toggleDropdown} className="dropdown-button">
            Menu
            </button>
            {isOpen && <div className="dropdown-menu">{options}</div>}
        </div>
      </div>

  );

}

export default MenuView;