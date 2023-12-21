import resolvePromise from "./resolvePromise";
import { createSummary } from "./textSource";
import fetchSubtitles from "./textSource";

export default {
  currentTextPromiseState: {},
  searchParams: {},
  textInput: {},

  async setTextSummary() {
    if (this.textInput.text) {
      try {
        const summary = await createSummary(this.textInput.text);
        this.currentTextPromiseState.promise = Promise.resolve();
        this.currentTextPromiseState.summary = summary;
        this.textInput.text = summary;
      } catch (error) {
        console.error('Error creating summary:', error);
      }
    } else {
      console.warn('No text to summarize.');
    }
  },

  setTextBody(text) {
    this.textInput.text = text;
    // Testing
    console.log(this.textInput.text);
  },

  async handleURL() {
    try {
      const url = this.textInput.text;
      const videoID = url.replace("https://www.youtube.com/watch?v=", ""); // So we only retrieve the videoID
      const subtitles = await fetchSubtitles(videoID);
      this.textInput.text = subtitles;
    } catch (error) {
      console.error('Error fetching subtitles:', error);
    }
  },

}
