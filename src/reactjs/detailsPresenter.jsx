import DetailsView from "../views/detailsView";
import { observer } from "mobx-react-lite";


export default
observer( 
function Details(props) {
  const currentDishPromiseState = props.model.currentDishPromiseState;

  function addDishToMenu(){
    props.model.addToMenu(currentDishPromiseState.data);
  }

  function compareDishesACB(dish){
    return dish.id === props.model.currentDish;
  } 
  
  if (currentDishPromiseState.error) {
    return currentDishPromiseState.error.toString();

  } else if (!currentDishPromiseState.promise) {
    return "no data";

  } else if (currentDishPromiseState.promise && !currentDishPromiseState.data) {
    // no data and no error => loading
    return <img src="https://brfnenergi.se/iprog/loading.gif" alt="Loading" />;
    
  } else { //else display detailsview
    return (
      <DetailsView
        dishData={currentDishPromiseState.data}
        guests={props.model.numberOfGuests}
        addToMenu={addDishToMenu}
        isDishInMenu={props.model.dishes.find(compareDishesACB)} 
      />
    );
  }
}

);