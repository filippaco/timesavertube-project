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

  const saveTextWithSummary = async (originalText) => {
    try {
      // Call the createSummary function to get the summarized text
      const summary = await createSummary(originalText);

      if (auth.currentUser) {
        const userId = auth.currentUser.uid;
        const textsCollection = collection('texts');

        // Add the original text, summary, and other details to the "texts" collection
        const docRef = await addDoc(textsCollection, {
          userId,
          originalText,
          summary,
          timestamp: new Date(),
        });

        console.log('Text with summary saved with ID:', docRef.id);

        // Fetch and update the saved texts after saving
        await fetchSavedTexts();
      }
    } catch (error) {
      console.error('Error saving text with summary:', error.message);
    }
  };

  return (
    <div className="smallLogoContainer">
      <img src={timesavertube} alt="TimesaverTube Logo" className="smallLogo" onClick={() => (window.location.hash = '/')} />
      <div className="mainContent">
        <div className="info">
          <h1>Your Profile</h1>

          {/* Example: Button to save a new text with a summary */}
          <button onClick={() => saveTextWithSummary('Sample Text to Summarize')}>
            Save Sample Text with Summary
          </button>

          {savedTexts.length > 0 ? (
            <div>
              <h2>Saved Texts:</h2>
              <ul>
                {savedTexts.map((text, index) => (
                  <li key={index} className="profileText">
                    <strong>Original Text:</strong> {text.originalText}, <strong>Summary:</strong> {text.summary}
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


