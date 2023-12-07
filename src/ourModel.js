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


  setSearchType(type) {
    this.searchParams.type = type;
  },
}

