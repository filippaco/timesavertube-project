import React, { useState } from 'react';
import '/src/style.css';  
import timesavertube from '/src/logo.png';


function StartView(props) {
  
  function handleInputChangeACB(e) {
    props.searchTextEvent(e.target.value);
  }

  function startACB() {
    window.location.hash = '/options';
  }
  
  return (
    <div className="searchBar"> 
      <img src={timesavertube} className="logo" alt="TimeSaverTube Logo" />
      <div className='info'> Unlock the power of efficient learning </div>
  
      <input
        className="Bar"
        onChange={handleInputChangeACB}
        value={props.text}
        placeholder="Enter video URL..."
      />
      
      <button className="button" onClick={startACB} disabled={!props.text}>
        Start
      </button>

    </div>
  );
}

export default StartView;


