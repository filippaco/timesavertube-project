import React, { useState, useEffect } from 'react';
import '/src/style.css';  // Make sure to adjust the path based on your file structure
import { createSummary } from "../ourSource";
import timesavertube from './timesavertube.jpeg'

function StartView(props) {
  const [summary, setSummary] = useState(null);
  const [startSearching, setStartSearching] = useState(false)
  console.log(props.model)
  useEffect(() => {
    if (props.text) {
    console.log(props.text)
      // For testing purposes, use a placeholder text
      const placeholderText = 'This is a placeholder summary';
      
      // Uncomment the following line and comment the createSummary call for testing
      setSummary(placeholderText);
      
      // Comment the following line for testing
      createSummary(props.text)
        .then(result => {
          setSummary(result);
        })
        .catch(error => {
           console.error('Error creating summary:', error);
        });
    }
  }, [props.text]);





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
      <div>{summary}</div>
      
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
    
      {true && startSearching && (
        <progress
          value={props.progress || 0}
          max="100"
          style={{ width: '100%' }}
        ></progress>
      )}
    </div>
  );
}

export default StartView;
