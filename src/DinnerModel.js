import { getDishDetails, searchDishes } from "./dishSource";
import resolvePromise from "./resolvePromise";


export default {
  numberOfGuests: 2, 
  dishes: [],
  currentDish: null,
  searchParams: {},
  searchResultsPromiseState: {},
  currentDishPromiseState: {}, 

  setNumberOfGuests(nr){
    if (Number.isInteger(nr) && nr > 0) {
      this.numberOfGuests = nr;  
    } else {
      throw new Error("number of guests not a positive integer");
    }
  },
  
  addToMenu(dishToAdd){
    this.dishes = [...this.dishes, dishToAdd];
  },
  
  removeFromMenu(dishToRemove){
    function shouldWeKeepDishCB(dish){
      return dishToRemove.id !== dish.id;
    }
    this.dishes = this.dishes.filter(shouldWeKeepDishCB, dishToRemove);
  },

  setCurrentDish(id) { 
    if (!id || id === this.currentDish) {
        this.currentDishPromiseState = {}; // do nothing if ID is falsy or the same as the current
        return;
        }

        this.currentDish = id;
        this.currentDishPromiseState.promise = getDishDetails(id);

        resolvePromise(getDishDetails(id), this.currentDishPromiseState)
  },
  

  setSearchQuery(queryText) {
    this.searchParams.query = queryText;
  },


  setSearchType(type) {
    this.searchParams.type = type;
  },

  
  doSearch(searchParams) {

    resolvePromise(searchDishes(searchParams), this.searchResultsPromiseState);
  },
}

