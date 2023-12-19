import React, { useState } from 'react';
import '/src/style.css'; 


function Dropdown() {
    const [isOpen, setIsOpen] = useState(false);
    const [isLoggedIn] = useState(false);
  
    const toggleDropdown = () => {
      setIsOpen(!isOpen);
    };
  
    const options = (
        <div className="dropdown-menu font-sans text-purple-200">
          {isLoggedIn ? <a href="#/">Saved</a> : <a href="#/">Home</a>}
          <a href="#/about">About</a>
          {/* Logga ut alternativ här */}
        </div>
      );

      return (
        <div className="dropdown-container">
          <button onClick={toggleDropdown} className="dropdown-button">
            Options
          </button>
          {isOpen && (
            <div className="dropdown-menu">
              <a href="#/login">Login</a>  {/* Add login directory here */}
              <a href={isLoggedIn ? "#/saved" : "#/"}>{isLoggedIn ? "Saved" : "Home"}</a>
              <a href="#/about">About</a>
              {/* Add your log out option here */}
            </div>
          )}
        </div>
      );
    }
  
  export default Dropdown;