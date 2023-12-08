import React, { useState, useEffect } from 'react';
import '/src/style.css';  // Make sure to adjust the path based on your file structure
import { createSummary } from "../ourSource";
import timesavertube from './timesavertube.jpeg'

function StartView(props) {
  const [inputText, setInputText] = useState("");

  function handleInputChangeACB(e) {
    setInputText(e.target.value);
    props.searchTextEvent(e.target.value);
  }

  function searchNowACB() {
    props.searchNowEvent()
    //Run the API function HERE!!

    window.location.hash = '/options';
  }
  

  return (
    <div className="searchBar">
        <img
        src={timesavertube} 
        className="logo"
        />
        <h1 className="title">TimeSaverTube</h1>
      
        <input
          className="Bar"
          onChange={handleInputChangeACB}
          value={inputText}
          placeholder="Enter video URL..."
        />
        <button onClick={searchNowACB} name="Search" type="button">
          Start
        </button>

  
    
      {/*Progress Bar, lägg till if sats för när den nått 100? */}
    
      {/*true && (
        <progress
          value={props.progress || 0}
          max="100"
          style={{ width: '100%' }}
        ></progress>
      )*/}
      
    </div>
    
  );
}

export default StartView;
