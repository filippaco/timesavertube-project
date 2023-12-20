import React from 'react';
import '/src/style.css';  
import timesavertube from '/src/logo.png';



function aboutView(){
    //TODO, add app pitch here and maybe some short info about us (just names?)


    return (
        <div className="smallLogoContainer">
          <img src={timesavertube} alt="TimesaverTube Logo" className="smallLogo" onClick={function backToStart(){window.location.hash = '/';}} />
        <div className="mainContent">
          <div className="info">
            <h1>About TimeSaverTube</h1>
            <p>
              TimeSaverTube is a tool for busy students who seek more efficient learning. The user can paste a YouTube link, and by using an API that extracts the subtitles, the application will provide the raw text. Then, in combination with a text analysis API, we will provide options such as a summary and sentiment analysis. This will convert the content into a more easily digestible format so the student can sift through information quickly instead of having to go through long videos to find what they’re looking for.
            </p>
            <p>
              Unlock the power of efficient learning – use TimeSaverTube today and make every study session count!
            </p>
          </div>

 
            {/* Footer Section */}
            <footer className="footer">
                <p>© 2023 TimeSaverTube. All rights reserved. | Created by Filippa Ciuk Olsson, Pontus Herzén Hansson, Ebba Leppänen Gröndal, Zeynep Sude Caliskan</p>
            </footer>
        </div>
        </div>

      );


}

export default aboutView;