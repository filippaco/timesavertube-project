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
      <div className="text-slide">
        <div className="text-wrap">
          <div className="text">
            <span>UNLOCK the power of efficient learning</span>
            <span>USE TimeSaverTube today</span>
            <span>MAKE every study session count!</span>
          </div>
        </div>
      </div>
      
      <img src={timesavertube} className="logo" alt="TimeSaverTube Logo" />
      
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
