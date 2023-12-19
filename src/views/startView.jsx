import React, { useState } from 'react';
import '/src/style.css';  
import timesavertube from '/src/logo.png';
import fetchSubtitles from '/src/youtubeSubtitles';

function StartView(props){

  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn] = useState(false);
  

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  // State to hold the input value

  const [inputValue, setInputValue] = useState(props.text || '');
  const [apiResponse, setApiResponse] = useState('');

  function handleInputChangeACB(e) {
    // Update the state to the new input value
    props.searchTextEvent(e.target.value);
  }

  async function searchNowACB() {
    const response = await fetchSubtitles(inputValue);
    setApiResponse(response);
    window.location.hash = '/options';
  }
  

  /* for the dropdown menu options */
  const options = (
    <div className="dropdown-menu">
      {isLoggedIn && <a href="#/saved">Saved</a>}
      <a href="#/about">About</a>
      {!isLoggedIn && <a href="#/login">Login</a>}
    </div>
  );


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
      
      <button className="button" onClick={searchNowACB} disabled={!props.text}>
        Start
      </button>

      <div className="dropdown-container">
        <button onClick={toggleDropdown} className="dropdown-button">
          Options
        </button>
        {isOpen && <div className="dropdown-menu">{options}</div>}

      {/* Display the API response */}
      <div className="apiResponse">
        {"API RESPONSE HABIBTI" + apiResponse}
      </div>

    </div>
  </div>

  );
}

export default StartView;
