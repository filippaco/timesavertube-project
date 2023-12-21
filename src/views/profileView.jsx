import React, { useState, useEffect } from 'react';
import '/src/style.css';  
import timesavertube from '/src/logo.png';
import { addDoc, collection, getDocs, query, where } from 'firebase/firestore';
import { auth } from '../firebaseConfig.js';
import {createSummary} from "../textSource.js"; 


function ProfileView() {
  const [savedTexts, setSavedTexts] = useState([]);



  useEffect(() => {
    // Fetch saved texts when the component mounts
    fetchSavedTexts();
  }, []);

  const fetchSavedTexts = async () => {
    try {
      if (auth.currentUser) {
        const userId = auth.currentUser.uid;
        const textsCollection = collection('texts');
        const userTextsQuery = query(textsCollection, where('userId', '==', userId));
        const userTextsSnapshot = await getDocs(userTextsQuery);

        const userTexts = userTextsSnapshot.docs.map((doc) => doc.data());
        setSavedTexts(userTexts);
      }
    } catch (error) {
      console.error('Error fetching saved texts:', error.message);
    }
  };

 

  return (
    <div className="smallLogoContainer">
      <img src={timesavertube} alt="TimesaverTube Logo" className="smallLogo" onClick={() => (window.location.hash = '/')} />
      <div className="mainContent">
        <div className="info">
          <h1>Your Profile</h1>


          {savedTexts.length > 0 ? (
          <div>
            <h2>Saved Texts:</h2>
            <ul className="savedTextsList">
              {savedTexts.map((text, index) => (
                <li key={index} className="profileText">
                  <div className="savedTextCard">
                    <p className="originalText">{text.originalText}</p>
                    <p className="summaryText">Summary: {text.summary}</p>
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


