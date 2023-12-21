import React, { useState } from 'react';
import '/src/style.css';  
import timesavertube from '/src/logo.png';

function StartView(props){


  // State to hold the input value

  function handleInputChangeACB(e) {
    // Update the state to the new input value
    props.searchTextEvent(e.target.value);
  }

  function startClickACB(evt) {
    props.onStartClick(evt.target.value)
    window.location.hash = '/options';
  }
  


  return (
    <div className='startContainer'>
      <div className="searchBar"> 
        <img src={timesavertube} className="logo" alt="TimeSaverTube Logo" />
        <div className='info'> Unlock the power of efficient learning </div>
    
        <input
          className="Bar"
          onChange={handleInputChangeACB}
          placeholder="Enter Youtube video URL..."
        />
        
        <button className="button" onClick={startClickACB} disabled={!props.text}>
          Start
        </button>


      {/* Info Circle */}
   
          <div className="infoCircle">
            <span className="questionMark">?</span>
            <div className="infoBox">
              <p className="infoText">
                Welcome! To get started, paste the URL of the Youtube video you want to analyze.
              </p>
              <p className="infoText">
                This tool will provide you with a summary and sentiment analysis of the video content.
              </p>
            </div>
          </div>
      </div>
    </div>
  );
}

export default StartView;
