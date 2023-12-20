import React, { useState, useEffect } from 'react';
import '/src/style.css'; 
import timesavertube from '/src/logo.png';


function NavigationView(props) {

  const [inputText, setInputText] = useState("");


  const handleInputChangeACB = (e) => {
    setInputText(e.target.value);
    props.searchTextEvent(e.target.value);
  };

  const searchNowACB = () => {
    // Run the API function HERE!!
  };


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
    </div>
  );
}


export default NavigationView;