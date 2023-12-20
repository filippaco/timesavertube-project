import NavigationView from "../views/navigationView";
import React from 'react';
import html2pdf from 'html2pdf.js';

function OptionsView(props) {

  function summaryClickACB(evt){
    props.onSummaryClick(evt.target.value)
  }

  function saveAsPDF() {
    const element = document.getElementById('summaryContent'); // Replace 'summaryContent' with the ID of your summary content div
    const pdfOptions = {
      margin: 10,
      filename: 'summary.pdf',
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
    };

    html2pdf().from(element).set(pdfOptions).outputPdf();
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
                    <button className="button" onClick={saveAsPDF}>Save</button>
              </div>

              {/*
              <div className="newButton"> 
                    <button onClick = {function sendToStartCB(){window.location.hash = '/'}} className="button marginButton">Back</button>
              </div>*/}


          </div>
  );
}

export default OptionsView;