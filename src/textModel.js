import resolvePromise from "./resolvePromise";
import {createSummary} from './textSource'

export default {
  searchResultsPromiseState: {},
  currentDishPromiseState: {}, 
  textInput: {},

  setTextSummary(text) {
    //just nu skickar den bara en promise, men måste få ut själva summary
    this.textInput.text = createSummary(text);
    //testing
    console.log(this.textInput.text)
  },


  setTextBody(text) {
    this.textInput.text = text;
    //testing
    console.log(this.textInput.text)
  },


  //useful functions here

}



