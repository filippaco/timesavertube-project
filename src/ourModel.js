import resolvePromise from "./resolvePromise";
import {createSummary} from './ourSource'

export default {
  //some nice parameters here
  searchResultsPromiseState: {},
  currentDishPromiseState: {}, 
  searchParams: {},


  //useful functions here


  setSearchQuery(text) {
    this.searchParams.query = text;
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



