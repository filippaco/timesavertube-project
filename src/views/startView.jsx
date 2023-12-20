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
          value={props.text}
          placeholder="Enter video URL..."
        />
        
        <button className="button" onClick={startClickACB} disabled={!props.text}>
          Start
        </button>
      </div>

  </div>

  );
}

export default StartView;
