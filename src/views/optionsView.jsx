import NavigationView from "../views/navigationView";
import React, { useState, useEffect } from 'react';
import { auth } from '../firebaseConfig.js'; 


function OptionsView(props) {

  const [isLoggedIn, setIsLoggedIn] = useState(false);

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

  function saveText() {
    // Assuming this is where you get the text to save
    const textToSave = "Your text goes here";

    // Call the saveTextWithSummary function passed as a prop
    props.saveTextWithSummary(textToSave);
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
                    <button className="button">Sentiment analysis</button>
              </div>
              
                        
              {isLoggedIn ? ( // Render the "Save" button only if the user is logged in
        <div className="saveButton">   {/*lastFlexChild */}         
          <button className="button" onClick={saveText}>Save</button>
        </div>
      ) : null}
    </div>
  );
}

export default OptionsView;