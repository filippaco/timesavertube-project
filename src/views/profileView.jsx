import React, { useState, useEffect } from 'react';
import '/src/style.css';  
import timesavertube from '/src/logo.png';


function ProfileView(){
    //TODO

    const [savedTexts, setSavedTexts] = useState([]);

    useEffect(() => {
        // TODO: Fetch saved texts 
        // setSavedTexts([...]); // Replace [...] with fetched data
      }, []);



    return (
        <div className="smallLogoContainer">
            <img src={timesavertube} alt="TimesaverTube Logo" className="smallLogo" onClick={function backToStart(){window.location.hash = '/';}} />
            <div className="mainContent">
                <div className="info">

                <h1>Your Profile</h1>
            
                    {savedTexts.length > 0 ? (
                        <div>
                            <h2>Saved Texts:</h2>
                            <ul>
                                {savedTexts.map((text, index) => (
                                    <li key={index} className="profileText">{text}</li>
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
