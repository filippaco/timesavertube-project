import NavigationView from "../views/navigationView";
import React from 'react';

function OptionsView(props) {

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
              
                        
              <div className="saveButton">   {/*lastFlexChild */}         
                    <button className="button" onClick={saveText}>Save</button>
              </div>

          </div>
  );
}

export default OptionsView;