import NavigationView from "../views/navigationView";

function OptionsView(props) {

  function summaryClickACB(evt){
    props.onSummaryClick(evt.target.value)
  }

  
  return (
    
      <div className='layoutFlex'>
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
                    <button className="button">Save</button>
              </div>

              {/*
              <div className="newButton"> 
                    <button onClick = {function sendToStartCB(){window.location.hash = '/'}} className="button marginButton">Back</button>
              </div>*/}


          </div>
      </div>
  );
}

export default OptionsView;