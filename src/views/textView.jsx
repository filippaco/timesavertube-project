import React, { useState } from 'react';
import { saveToFirebase } from '/src/firebaseModel.js'; // Import your Firebase save function
import '/src/style.css';

export default function TextView(props) {
    const [text, setText] = useState("");

    const handleTextChange = (event) => {
        setText(event.target.value);
    };

    const handleSave = () => {
        saveToFirebase(props); // Save the text to Firebase
    };

    return (
        <div className="textcontainer">
            <textarea
                value={text}
                onChange={handleTextChange}
                placeholder="Enter text here..."
            />
            <button onClick={handleSave}>Save to Firebase</button>
            <div>{text}</div> {/* Display the current text */}
        </div>
    );
}
