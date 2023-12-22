import React, { useState, useEffect } from 'react';
import '/src/style.css';  
import timesavertube from '/src/logo.png';
import { auth } from '../firebaseConfig.js';
import { readFromFirebase } from '/src/firebaseModel.js';

function ProfileView() {
  const [savedTexts, setSavedTexts] = useState([]);

  useEffect(() => {
    // Set up an authentication state listener
    const unsubscribe = auth.onAuthStateChanged(user => {
      if (user) {
        // User is authenticated, fetch data
        readText();
      } else {
        // User is not authenticated
        console.log("User is not authenticated");
      }
    });

    // Clean up the listener when the component unmounts
    return () => unsubscribe();
  }, []);

  function readText() {
    readFromFirebase()
      .then(data => {
        // Check if data is an object and has the property 'text'
        if (data && typeof data === 'object' && data.hasOwnProperty('text')) {
          setSavedTexts([data.text]); // Set the saved texts to an array containing this single text
        } else {
          // If the data is not in the expected format, log for debugging
          console.log("Unexpected data format from the database, received:", data);
        }
      })
      .catch(error => {
        console.error("Error reading from Firebase:", error);
      });
  }
  
  

  return (
    <div className="smallLogoContainer">
      <img src={timesavertube} alt="TimesaverTube Logo" className="smallLogo" onClick={() => (window.location.hash = '/')} />
      <div className="mainContent">
        <div className="info">
          <h1>Your Profile</h1>
          {savedTexts.length > 0 ? (
            <div>
              <h2>Most recently saved text:</h2>
              <ul className="savedTextsList">
              {savedTexts.map((text, index) => (
                <li key={index} className="profileText">
                  <div className="savedTextCard">
                    <p className="summaryText">{text}</p>
                  </div>
                </li>
              ))}
              </ul>
            </div>
          ) : (
            <p>No texts saved yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProfileView;
