import React, { useState } from 'react';
import { saveToFirebase } from '/src/firebaseModel.js';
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
    };

    return (
        <div className="textcontainer" onInput={handleTextChange} onBlur={handleTextChange}>
            {/* Display the current text, which will be edited directly */}
            {props.textBody}
            <button onClick={handleSave}>Save to Firebase</button>
        </div>
    );
}
