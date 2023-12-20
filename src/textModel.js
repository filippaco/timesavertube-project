import resolvePromise from "./resolvePromise";
import {createSummary} from "./textSource";

export default {
  currentTextPromiseState: {},
  searchParams: {},
  textInput: {},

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

  
}



