# timesavertube
group 27

## Short description of our project

TimeSaverTube is a tool designed for busy students seeking more efficient learning.
The application allows users to paste a YouTube link, leveraging an API to extract subtitles and providing raw text. 
Further, in combination with a text analysis API, TimeSaverTube offers features such as summarization, sentiment analysis, and information extraction. 
This transforms content into a more easily digestible format, enabling students to quickly sift through information without having to navigate through lengthy videos. 
Future plans include implementing built-in JavaScript methods to allow users to save the processed text in their desired format, such as a PDF.


### What We Have Done
- Implemented a user interface for pasting YouTube links.
- We have setup the basic framework code. 
- Showing the data from one API call.
- Utilized a text analysis API to perform summarization. 
- Configured API settings in `apiConfig.js` for secure communication.
- Set up routing using `react-router-dom` in `ReactRoot.jsx` to navigate between views.
- Created a `startPresenter.jsx` file to manage the presentation logic for the Start view.

### What We still plan to do
- Integrate the second API to extract subtitles from provided YouTube links.
- Provide a responsive design for a seamless user experience as possible.


## Our project file structure 
- `src/`
- `views/`: Contains React components representing different views/pages.
   - `StartView.jsx`: Component for the initial view.
   - `OptionsView.jsx`: Component for the options view.
- `react/`: 
- `style.css`: CSS file for styling the application.
- `apiConfig.js`: Configuration file for API settings.
- `ReactRoot.jsx`: Main component setting up routing.
- `startPresenter.jsx`: Presenter component for the Start view.
