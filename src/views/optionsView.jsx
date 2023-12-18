import "/src/style.css"; // Ensure this path is correct and the file contains necessary styles
import { createSummary } from '../textSource'; // Adjust the path as needed
import React, { useState } from 'react';
import timesavertube from '/src/logo.png'

function OptionsView(props) {
  function summaryClickACB(evt){
    props.onSummaryClick(evt.target.value)
  }

  return (
    
      <div className='rightSide'>
        <div className="buttonsParent">
          <div className="middleFlexChild">
            <div className="summaryButtonContainer">
              <button className="button" onClick={summaryClickACB}>
              Summary
            </button>
            </div>
          </div>
          <div className="lastFlexChild">
          <div className="newButtonContainer">
            <button onClick = {function sendToStartCB(){window.location.hash = '/'}} className="button marginButton">
              New
            </button>
            </div>
            <div className="saveButtonContainer">
            <button className="button">
              Save
            </button>
            </div>
          </div>
        </div>
      </div>
  );
}

export default OptionsView;
