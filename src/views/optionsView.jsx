import NavigationView from "../views/navigationView";
import React, { useState, useEffect } from 'react';
import { auth } from '../firebaseConfig.js'; 


function OptionsView(props) {

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isSaveButtonClicked, setIsSaveButtonClicked] = useState(false);


  useEffect(() => {
    // Check the user's authentication status and update the state accordingly
    const unsubscribe = auth.onAuthStateChanged((user) => {
      setIsLoggedIn(!!user); // Set to true if user is logged in, false otherwise
    });
  
    return () => {
      unsubscribe();
    };
  }, []);

  function summaryClickACB(evt){
    props.onSummaryClick(evt.target.value)
  }

  return (
    <div className="buttonsParent">
      <div className="dropdownButton">
        <NavigationView options={props.options} isLoggedIn={props.isLoggedIn} />
      </div>
      <div className="summaryButton">
        <button className="button" onClick={summaryClickACB}>Summary</button>
      </div>
      <div className="sentimentButton">         
        <button className="button">Sentiment analysis</button>
      </div>
    </div>
  );
}
export default OptionsView;