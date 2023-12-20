import React, { useState, useEffect } from 'react';
import '/src/style.css';  

function ProfileView(){
    //TODO

    const [savedTexts, setSavedTexts] = useState([]);

    useEffect(() => {
        // TODO: Fetch saved texts 
        // setSavedTexts([...]); // Replace [...] with fetched data
      }, []);



    return (
        <div className="mainContent">
        <h1>Your Profile</h1>
        
        {savedTexts.length > 0 ? (
            <div>
            <h2>Saved Texts:</h2>
            <ul>
                {savedTexts.map((text, index) => (
                <li key={index}>{text}</li>
                ))}
            </ul>
            </div>
        ) : (
            <p>No texts saved yet.</p>
        )}
        </div>
    );
}

export default ProfileView;
