import React, { useState, useEffect } from 'react';
import '/src/style.css';  
import timesavertube from '/src/logo.png'


function SearchBarView(props) {
    const [inputText, setInputText] = useState("");
  
    function handleInputChangeACB(e) {
      setInputText(e.target.value);
      props.searchTextEvent(e.target.value);
    }
  
    function searchNowACB() {
      //Run the API function HERE!!
      }

    return(
        <div className="smallSearchBar">
        <img src={timesavertube} className="logo" />
  
        <div className="searchBarContent">
          <input
            className="Bar"
            onChange={handleInputChangeACB}
            value={inputText}
            placeholder="Enter video URL..."
          />
          <button className="button" onClick={searchNowACB}>
            Start
          </button>
        </div>
      </div>
    );
  }

export default SearchBarView;