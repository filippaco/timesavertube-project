import resolvePromise from "./resolvePromise";
import {createSummary} from "./textSource";

export default {
  searchPromiseState: {},
  searchParams: {},
  textInput: {},

  setTextSummary(text) {
    this.textInput.text = text;
  },


  setTextBody(text) {
    console.log(text);
    this.textInput.text = text;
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



