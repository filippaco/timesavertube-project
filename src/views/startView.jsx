import React, { useState } from 'react';
import '/src/style.css';  
import timesavertube from '/src/logo.png';


function StartView(props) {
  
  function handleInputChangeACB(e) {
    props.searchTextEvent(e.target.value);
  }

<<<<<<< Updated upstream
  function startACB() {
    window.location.hash = '/options';
=======
  async function startClickACB(evt) {
    await props.checkURLEvent(evt.target.value)

    console.log("startClickACB: before onStartClick");
    props.onStartClick(evt.target.value);
    console.log("startClickACB: after onStartClick, props.urlState:", props.urlState);

    if(props.urlState === true){
      console.log("hi")
      window.location.hash = '/options';}
    else{
      console.log("No")
    }
>>>>>>> Stashed changes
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


