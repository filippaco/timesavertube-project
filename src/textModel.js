import resolvePromise from "./resolvePromise";
import {createSummary} from "./textSource";
import fetchSubtitles from "./textSource";


export default {
  currentTextPromiseState: {},
  searchParams: {},
  textInput: {},
  goodUrl: true,

async setTextSummary() {
    if (this.textInput.text) {
      const summary = await createSummary(this.textInput.text);
      this.currentTextPromiseState.promise = Promise.resolve();
      this.currentTextPromiseState.summary = summary;
      this.textInput.text = summary;

    } else {
      console.warn('No text to summarize.');
    }
  },

  setTextBody(text) {
    
    this.textInput.text = text;
  },

  async handleURL(){  
    const url = this.textInput.text;

    if (url.startsWith("https://www.youtube.com/watch?v=")){
    const videoID = url.replace("https://www.youtube.com/watch?v=", "") //so we only retrieve the videoID


    //const subtitles = await fetchSubtitles(videoID);
    const subtitles = "NÄÄMEN ffffffffffffffffffffffffffffffffffffffffffffffffffTJNEA";
    this.currentTextPromiseState.promise = Promise.resolve();
    this.currentTextPromiseState.subtitles = subtitles;

    this.textInput.text = subtitles;}
  },
    
   saveTextWithSummary(){
    const summary = createSummary(text);
    setSavedTexts([...savedTexts, { originalText: text, summary }]);
    }
}



