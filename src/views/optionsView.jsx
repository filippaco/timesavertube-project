import React, { useState, useEffect } from 'react';
import { auth } from '../firebaseConfig.js'; 
import { saveToFirebase} from "../firebaseModel";
import timesavertube from '/src/logo.png';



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
    if (isSaveButtonClicked) {
      return;
    }
    setIsSaveButtonClicked(true);
    props.saveTextWithSummary(props.text);
  
    // Assuming props.text is the text you want to save and it's a serializable data type (like String)
    const dataToSave = { text: props.text }; // Create a simple object with only the data you want to save
  
    saveToFirebase(dataToSave)
      .then(() => {
          console.log("Saved successfully to Firebase");
          setIsSaveButtonClicked(true); // Reset the save button state
      })
      .catch(error => {
          console.error("Error saving to Firebase:", error);
          setIsSaveButtonClicked(false); // Reset the save button state in case of an error
      });
  };
  
  
  return (
          
          <div className="buttonsParent">

        
          <div className="smallLogoContainer">
          <img src={timesavertube} alt="TimesaverTube Logo" className="smallLogo" onClick={function backToStart(){console.log('Clicked on logo'); window.location.hash = '/';}} />
        </div>

            <div className="dropdownButton">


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