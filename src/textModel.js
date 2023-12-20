import resolvePromise from "./resolvePromise";
import {createSummary} from "./textSource";
import fetchSubtitles from "./textSource";

export default {
  currentTextPromiseState: {},
  searchParams: {},
  textInput: {},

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

    //testing
    console.log(this.textInput.text)
  },

  async handleURL(){  
    const url = this.textInput.text;
    console.log("hello"+url) 
    const videoID = url.replace("https://www.youtube.com/watch?v=", "") //so we only retrieve the videoID
    console.log("hi"+videoID)

    const subtitles = await fetchSubtitles(videoID);

    const concatenatedText = subtitles.map(subtitle => subtitle.text).join(' ');
    console.log('Concatenated Text:', concatenatedText); 

    this.textInput.text = concatenatedText;

    //testing
    console.log(this.textInput.text)
  },
    
}



