import React, { useState } from 'react';
import { saveToFirebase, readFromFirebase } from '/src/firebaseModel.js';
import '/src/style.css';

export default function TextView(props) {
    const [text, setText] = useState("");

    const handleTextChange = (event) => {
        // Update text based on contentEditable div's innerText
        setText(event.currentTarget.innerText);
    };

    const handleSave = () => {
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

    return (
        <div className="containerFlex">
            <h1 className = "containerFlexHeader">Fetched text from URL</h1>
            <div className="topFlex">
                <div className="textcontainer" onInput={handleTextChange} onBlur={handleTextChange}>
                    {props.textBody}
                </div>
            </div>
            <div className="bottomFlex">
                <button className="saveButton" onClick={handleSave}>
                    Save to Firebase
                </button>
            </div>
        </div>
      );
    }
