import React, { useState } from 'react';
import '/src/style.css';  
import timesavertube from '/src/logo.png';
import fetchSubtitles from '/src/youtubeSubtitles';

function StartView(props){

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


      {/* Display the API response */}
      <div className="apiResponse">
        {"API RESPONSE HABIBTI" + apiResponse}
      </div>

  </div>

  );
}

export default StartView;
