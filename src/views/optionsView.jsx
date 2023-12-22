import NavigationView from "../views/navigationView";
import React, { useState, useEffect } from 'react';
import { auth } from '../firebaseConfig.js'; 
import { saveToFirebase, readFromFirebase } from '/src/firebaseModel.js';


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

  function handleSave(){
    saveText()
    // Construct the object to save based on the current text state
    saveToFirebase(props); // Make sure to pass the correct object to save
    readFromFirebase()
    .then(value => {
        console.log("From database:", value.textBody);
    })
    .catch(error => {
        console.error("Error reading from Firebase:", error);
    });
};

  function summaryClickACB(evt){
    props.onSummaryClick(evt.target.value)
  }

  function sentimentClickACB(evt){
    props.onSentimentClick(evt.target.value)
  }

  function saveText() {
    // If the button is already clicked, do nothing
    if (isSaveButtonClicked) {
      return;
    }

    // Assuming this is where you get the text to save
    const textToSave = "Your text goes here";

    // Call the saveTextWithSummary function passed as a prop
    props.saveTextWithSummary(textToSave);

    // Update the state to mark the button as clicked
    setIsSaveButtonClicked(true);
  }
  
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