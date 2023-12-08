import React, { useState, useEffect } from 'react';
import '/src/style.css';  // Make sure to adjust the path based on your file structure
import { createSummary } from "../ourSource";
import timesavertube from './timesavertube.jpeg'

function StartView(props) {

  function searchTextACB(value) {
    console.log("Value:", value);
    props.searchTextEvent(value);
  }

  function searchNowACB() {
    props.searchNowEvent()
    //Run the API function HERE!!
    window.location.hash = '/options'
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
        onChange={(e) => searchTextACB(e.target.value)}
        value={props.text || ""}
        placeholder="Enter video URL..."
      ></input>
      <button onClick={searchNowACB} name="Search" type="button">
        Start
      </button>

  

      {/* Progress Bar, lägg till if sats för när den nått 100? */}
    
      var i = 0;
function move() {
  if (i == 0) {
    i = 1;
    var elem = document.getElementById("myBar");
    var width = 1;
    var id = setInterval(frame, 10);
    function frame() {
      if (width >= 100) {
        clearInterval(id);
        i = 0;
      } else {
        width++;
        elem.style.width = width + "%";
      }
    }
  }
} 
}

export default StartView;
