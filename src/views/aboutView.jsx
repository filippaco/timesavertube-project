import React from 'react';
import '/src/style.css';  


function aboutView(){
    //TODO, add app pitch here and maybe some short info about us (just names?)


    return (
        <div className="mainContent">
          <div className="info">
            <h1>About TimeSaverTube</h1>
            <p>
              TimeSaverTube is a tool for busy students who seek more efficient learning. The user can paste a YouTube link, and by using an API that extracts the subtitles, the application will provide the raw text. Then, in combination with a text analysis API, we will provide options such as a summary, sentiment analysis, and information extraction. This will convert the content into a more easily digestible format so the student can sift through information quickly instead of having to go through long videos to find what they’re looking for. We plan to use built-in JavaScript methods so the user can save the text in the desired format as a PDF.
            </p>
            <p>
              Unlock the power of efficient learning – use TimeSaverTube today and make every study session count!
            </p>
          </div>
        </div>
      );

}

export default aboutView;