import React, { useState } from 'react';
import '/src/style.css';  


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
          <div className="searchBarContent">
            <input className="Bar" onChange={handleInputChangeACB} value={inputText} placeholder="Enter video URL..."/>
          </div>
          
          <div className="startButton">
              <button className="button" onClick={searchNowACB}>Start</button>
          </div>
      </div>
    );
  }

export default SearchBarView;