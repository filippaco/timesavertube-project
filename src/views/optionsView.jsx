import NavigationView from "../views/navigationView";
import React from 'react';
import html2pdf from 'html2pdf.js';

function OptionsView(props) {

  function summaryClickACB(evt){
    props.onSummaryClick(evt.target.value)
  }

  return (
    
          <div className="buttonsParent">

              <div className="summaryButton">
                    <button className="button" onClick={summaryClickACB}>Summary</button>
              </div>

          </div>
  );
}

export default OptionsView;