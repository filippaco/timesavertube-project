import React, { useState } from 'react';
import '/src/style.css'; 
import timesavertube from '/src/logo.png';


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
    <div className="dropdown-menu">
      <a href={isLoggedIn ? "#/saved" : "#/"}>{isLoggedIn ? "Saved" : "Home"}</a>
      <a href="#/about">About</a>
      {!isLoggedIn && <a href="#/login">Login</a>}
      {/* Add your log out option here */}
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