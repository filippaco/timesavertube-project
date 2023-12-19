import React, { useState } from 'react';
import '/src/style.css'; 

function NavigationView(props) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn] = useState(false);
  const [inputText, setInputText] = useState("");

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
    <div className="dropdown-menu font-sans text-purple-200">
      <a href={isLoggedIn ? "#/saved" : "#/"}>{isLoggedIn ? "Saved" : "Home"}</a>
      <a href="#/about">About</a>
      {!isLoggedIn && <a href="#/login">Login</a>}
      {/* Add your log out option here */}
    </div>
  );

  return (
    <div className="dropdown-container">
      <button onClick={toggleDropdown} className="dropdown-button">
        Options
      </button>
      {isOpen && (
        <div className="dropdown-menu">
          {options}
        </div>
      )}

      <div className="smallSearchBar">
        <div className="searchBarContent">
          <input className="Bar" onChange={handleInputChangeACB} value={inputText} placeholder="Enter video URL..." />
        </div>

        <div className="startButton">
          <button className="button" onClick={searchNowACB}>Start</button>
        </div>
      </div>
    </div>
  );
}

export default NavigationView;