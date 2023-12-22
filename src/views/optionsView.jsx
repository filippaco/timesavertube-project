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

  function sentimentClickACB(evt){
    props.onSentimentClick(evt.target.value)
  }

  function saveText() {
    if (isSaveButtonClicked) {
      return;
    }

    setIsSaveButtonClicked(true);
  }

  const handleSave = () => {
    saveText()
    // Construct the object to save based on the current text state
    saveToFirebase(props.text); // Make sure to pass the correct object to save
    readFromFirebase()
    .then(value => {
        console.log("From database:", value.textBody);
    })
    .catch(error => {
        console.error("Error reading from Firebase:", error);
    });
};
  
  return (
    
          <div className="buttonsParent">
            <div className="dropdownButton">
            {/* Pass isLoggedIn as a prop to the Dropdown component */}
            <NavigationView options={props.options} isLoggedIn={props.isLoggedIn} />
          </div>
              <div className="summaryButton"> {/*topFlexChild */} 
                    <button className="button" onClick={summaryClickACB}>Summary</button>
              </div>

              <div className="sentimentButton">   {/*middleFlexChild */}         
                    <button className="button" onClick={sentimentClickACB}>Sentiment analysis</button>
              </div>
              
                        
              {isLoggedIn ? (
          <div className="saveButton">
            <button
              className={`button ${isSaveButtonClicked ? 'saved' : ''}`}
              onClick={handleSave}
            >
              {isSaveButtonClicked ? 'Saved' : 'Save'}
            </button>
          </div>
        ) : null}
    </div>
  );
}
export default OptionsView;