import SidebarView from "../views/sidebarView.jsx";
import { observer } from "mobx-react-lite";
import setNumberOfGuests from "../DinnerModel";
import setCurrentDish from "../DinnerModel";
import removeFromMenu from "../DinnerModel";

export default
observer(             // needed for the presenter to update (its view) when relevant parts of the model change
    function Sidebar(props){
        function setGuestsACB(nr){
            return props.model.setNumberOfGuests(nr)
        }

        function setDishACB(dish){
            return props.model.setCurrentDish(dish.id)
        }

        function removeDishACB(dish){
            return props.model.removeFromMenu(dish)
        }

        return <SidebarView 
        number={props.model.numberOfGuests}
        dishes={props.model.dishes}
        onNumberChange={setGuestsACB}
        onLinkClick={setDishACB}
        onXClick={removeDishACB}
        />;
    }
);