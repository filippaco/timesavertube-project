import React, { useState } from 'react';
import { saveToFirebase, readFromFirebase } from '/src/firebaseModel.js';
import '/src/style.css';

export default function TextView(props) {
    const [text, setText] = useState("");

    const handleTextChange = (event) => {
        // Update text based on contentEditable div's innerText
        setText(event.currentTarget.innerText);
    };

    return (
        <div className="containerFlex">
            <div className="topFlex">
                <div className="textcontainer" onInput={handleTextChange} onBlur={handleTextChange}>
                    {props.textBody}
                </div>
            </div>
        </div>
      );
    }
