import React, { useState, useEffect } from 'react';
import '/src/style.css';  // Make sure to adjust the path based on your file structure
import { createSummary } from "../ourSource";
import timesavertube from './timesavertube.jpeg';

function StartView(props) {
  const [summary, setSummary] = useState(null);
  const [startSearching, setStartSearching] = useState(false);
  const [inputText, setInputText] = useState(""); // Local state for the input text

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

  // Handle the text change locally
  function handleInputChange(e) {
    setInputText(e.target.value);
    // If you want to update the parent component as well
    props.searchTextEvent(e.target.value);
  }

  function searchNowACB() {
    // Here, you would start searching and update the `startSearching` state
    setStartSearching(true);
    // Run the API function or whatever processing you need to do
    window.location.hash = '/options';
  }
  
  return (
    <div className="searchBar">
        <img src={timesavertube} className="logo" alt="TimeSaverTube logo" />
        <h1 className="title">TimeSaverTube</h1>
        <div>{summary}</div>
      
        <input
          className="Bar"
          onChange={handleInputChange}
          value={inputText}
          placeholder="Enter video URL..."
        />
        <button onClick={searchNowACB} name="Search" type="button">
          Start
        </button>

        {/* Progress Bar, lägg till if sats för när den nått 100? */}
        {startSearching && (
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
