import React, { useState, useEffect } from 'react';
import '/src/style.css';  
import { createSummary } from "../ourSource";
import timesavertube from '/src/logo.png'

function StartView(props) {
  const [inputText, setInputText] = useState("");

  function handleInputChangeACB(e) {
    setInputText(e.target.value);
    props.searchTextEvent(e.target.value);
  }

  function searchNowACB() {
    //Run the API function HERE!!

    window.location.hash = '/options';
  }
  

  return (
    <div className="searchBar"> 
      <div className ="text-slide">
        <div className = "text-wrap">
          <div className = "text">
            <span>UNLOCK the power of efficient learning</span>
            <span>USE TimeSaverTube today</span>
            <span> MAKE every study session count!</span>


          </div>
        </div>


      </div>
    


        
    <img
      src={timesavertube} 
      className="logo"
      />
       
      
        <input
          className="Bar"
          onChange={handleInputChangeACB}
          value={inputText}
          placeholder="Enter video URL..."
        />

        <button className="button" onClick={searchNowACB} >
          Start
        </button>
    
      {/*Progress Bar, lägg till if sats för när den nått 100? */}
      
    </div>
    
  );
}

export default StartView;
