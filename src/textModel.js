import resolvePromise from "./resolvePromise";
import {createSummary} from "./textSource";

export default {
  currentTextPromiseState: {},
  searchParams: {},
  textInput: {},
<<<<<<< Updated upstream
=======
  goodUrl: false,
>>>>>>> Stashed changes

  setTextSummary(value){


      this.setTextBody(
      createSummary(value)
      .then(response => {
      response.summary;
      }))
  

    },


  setTextBody(text) {
    this.textInput.text = text;

    //testing
    console.log(this.textInput.text)
  },

<<<<<<< Updated upstream
  
=======
  checkURL(){
    const url = this.textInput.text;

  if (url.startsWith("https://www.youtube.com/watch?v=")){
    console.log("pony")
      this.goodUrl = true;
  }
  else{
    console.log("hellooo")
      this.goodUrl = false;
  }
  },

  async handleURL(){  
    const url = this.textInput.text;

    const videoID = url.replace("https://www.youtube.com/watch?v=", "") //so we only retrieve the videoID


    const subtitles = await fetchSubtitles(videoID);
    this.currentTextPromiseState.promise = Promise.resolve();
    this.currentTextPromiseState.subtitles = subtitles;

    this.textInput.text = subtitles;
  
  },
    
>>>>>>> Stashed changes
}



