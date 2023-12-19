import React, { useState } from 'react';
import '/src/style.css';  
import timesavertube from '/src/logo.png';

function StartView(props) {
  // State to hold the input value
  const [inputValue, setInputValue] = useState(props.text || '');

  function handleInputChangeACB(e) {
    // Update the state to the new input value
    setInputValue(e.target.value);
    props.searchTextEvent(e.target.value);
  }

  function searchNowACB() {
    // Run the youtube captions API function HERE (?)
    window.location.hash = '/options';
  }

  return (
    <div className="searchBar"> 
 
      
      <img src={timesavertube} className="logo" alt="TimeSaverTube Logo" />
      <div className='info'> Unlock the power of efficient learning </div>
  
      
      <input
        className="Bar"
        onChange={handleInputChangeACB}
        value={inputValue}
        placeholder="Enter video URL..."
      />
      
      {/* Now, magically the button is disabled if inputValue is empty */}
      <button className="button" onClick={searchNowACB} disabled={!inputValue.trim()}>
        Start
      </button>
      
      {/* Progress Bar, add an if-statement when it reaches 100? */}
    </div>
  );
}

export default StartView;
