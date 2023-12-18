import "/src/style.css"; // Ensure this path is correct and the file contains necessary styles
import { createSummary } from '../ourSource'; // Adjust the path as needed
import React, { useState } from 'react';
import timesavertube from '/src/logo.png'

function OptionsView() {
  const [apiResponse, setApiResponse] = useState('');

  const handleSummaryClick = () => {
    const text = `Cutest Cat Video Of All Time!!!!!  
    [Soft piano music playing]
    [Giggles] "Look at this little furball!"
    "Hey, everyone! It's playtime with my adorable kitten!"
    [Kitten meows softly]
    "Isn't he just the cutest thing ever?"
    [Camera zooms in on the tiny kitten playing]
    "We've got some toys today. Let's see what he likes!"
    [Rustling sound as the girl takes out toys]
    "Oh, he's pouncing! Look at those tiny claws!"
    [Kitten makes a playful chirping noise]
    "I can't get enough of his little purrs!"
    [Camera angle changes to capture their interaction]
    "Who knew a tiny kitten could bring so much joy?"
    [Girl softly sings a lullaby while petting the kitten]
    "Cuteness overload! I can't handle it!"
    [Kitten stretches and yawns]
    "Thanks for joining us in this precious moment."
    [Video ends with the girl and kitten snuggling]`;

    createSummary(text)
      .then(response => {
        setApiResponse(JSON.stringify(response.summary));
      })
      .catch(error => {
        console.error('Error:', error);
        setApiResponse('Error: ' + error.message);
      });
  };
  return (
    
    <div className='layoutFlex'>
           {/*<img
        src={timesavertube} 
        className="smallLogo"
  />*/}
  
      <div className='leftSide'>
       
        <h1>Cutest Cat Video Of All Time!!!!!</h1>  
        <p>[Soft piano music playing]
        [Giggles] "Look at this little furball!"
        "Hey, everyone! It's playtime with my adorable kitten!"
        [Kitten meows softly]
        "Isn't he just the cutest thing ever?"
        [Camera zooms in on the tiny kitten playing]
        "We've got some toys today. Let's see what he likes!"
        [Rustling sound as the girl takes out toys]
        "Oh, he's pouncing! Look at those tiny claws!"
        [Kitten makes a playful chirping noise]
        "I can't get enough of his little purrs!"
        [Camera angle changes to capture their interaction]
        "Who knew a tiny kitten could bring so much joy?"
        [Girl softly sings a lullaby while petting the kitten]
        "Cuteness overload! I can't handle it!"
        [Kitten stretches and yawns]
        "Thanks for joining us in this precious moment."
        [Video ends with the girl and kitten snuggling]
        </p>
      </div>
    
      <div className='rightSide'>
        <div className="buttonsParent">
          <div className="middleFlexChild">
            <div className="summaryButtonContainer">
              <button className="button" onClick={handleSummaryClick}>
              Summary
            </button>
            </div>
            {apiResponse && <div className="apiResponse">{apiResponse}</div>}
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
    </div>
  );
}

export default OptionsView;
