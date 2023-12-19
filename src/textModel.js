import resolvePromise from "./resolvePromise";
import {createSummary} from "./textSource";

export default {
  searchPromiseState: {},
  searchParams: {},
  textInput: {},

  setTextSummary(text) {
    //just nu skickar den bara en promise, men måste få ut själva summary
    this.textInput.summary = createSummary(text);
    //testing
    console.log(this.textInput.summary)
  },


  setTextBody(text) {
    this.textInput.text = text;
    //testing
    console.log(this.textInput.text)
  },



  addToSaved(){
    //TODO
  },


  removeFromSaved(){
    //TODO
  },


  currentText(){
    // ????
  }, 



  doSearch(searchParams){
    // defining a searchResultsPromiseState model property, whose initial value is the empty object {}
    this.searchResultsPromiseState = {};
    
    // Assuming searchDishes returns a promise
    this.searchResultsPromiseState.promise = searchDishes(searchParams);

    // Use resolvePromise to handle promise resolution
    resolvePromise(this.searchResultsPromiseState.promise, this.searchResultsPromiseState);
}

}



