import React, { useState, useEffect } from 'react';
import '/src/style.css';  // Make sure to adjust the path based on your file structure
import { createSummary } from "../ourSource";
import timesavertube from './timesavertube.jpeg'

function StartView(props) {
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    if (props.text) {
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

  function SearchACB() {
    props.searchEvent();
  }

  function searchTextACB(value) {
    props.searchTextEvent(value);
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
        onChange={(e) => {
          searchTextACB(e.target.value);
        }}
        value={props.text || ""}
        placeholder="Enter text..."
      ></input>
      <button onClick={SearchACB} name="Search" type="button">
        Start
      </button>

      {/* Progress Bar */}
      {props.loading && (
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
