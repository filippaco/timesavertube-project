import React, { useState, useEffect } from 'react';
import '/src/style.css'; 
import timesavertube from '/src/logo.png';


function NavigationView(props) {

  function handleInputChangeACB(e){
    props.searchTextEvent(e.target.value);
  };


  function startClickACB(evt) {
    props.onStartClick(evt.target.value)
    window.location.hash = '/options';
    
  }


  return (

    <div className="navigation-container">
      <div className="logo-and-search-container">
        <div className="smallLogoContainer">
          <img src={timesavertube} alt="TimesaverTube Logo" className="smallLogo" onClick={function backToStart(){console.log('Clicked on logo'); window.location.hash = '/';}} />
        </div>

        <div className="smallSearchBar">
          <div className="searchBarContent">
            <input
              className="Bar"
              onChange={handleInputChangeACB}
              value={props.text}
              placeholder="Enter Youtube video URL..."
            />
          </div>
          <div className="startButton">
            <button className="button" onClick={startClickACB} disabled={!props.text}>
              Start
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}


export default NavigationView;