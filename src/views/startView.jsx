import React, { useState } from 'react';
import '/src/style.css';  
import timesavertube from '/src/logo.png';
import fetchSubtitles from '/src/youtubeSubtitles';
import model from '/src/textModel'; // Import the model

function StartView(props) {
  const [inputValue, setInputValue] = useState(props.text || '');
  const [apiResponse, setApiResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  function handleInputChangeACB(e) {
      // Update the local state with the new input value
      setInputValue(e.target.value);
  }

  async function searchNowACB() {
      setIsLoading(true); // Indicate loading state
      //const response = await fetchSubtitles(inputValue);
      const response = "sdgsgdsdgsgsgsdgsg"
      setApiResponse(response); // Update state with API response
      props.searchTextEvent(response);
      window.location.hash = '/options';
      setIsLoading(false); // Reset loading state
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

          <button className="button" onClick={searchNowACB} disabled={!inputValue}>
              Start
          </button>
      </div>
  );
}

export default StartView;

