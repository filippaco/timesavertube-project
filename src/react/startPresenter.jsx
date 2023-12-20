import StartView from "../views/startView.jsx";
import LoginView from "../views/loginView.jsx";
import { observer } from "mobx-react-lite";
import NavigationView from "../views/navigationView.jsx";
import MenuView from "../views/menuView.jsx";


export default 
observer(
    function Start(props){

    // function for conditional rendering?
    function renderSearchView(){
        if (!props.model.searchPromiseState.promise) {
            return <div>No data</div>;
          } else if (!props.model.searchPromiseState.data && !props.model.searchPromiseState.error) {
            return <img src = "https://brfenergi.se/iprog/loading.gif" ></img>;
          } else if (!props.model.searchPromiseState.data && props.model.searchPromiseState.error) {
            console.log(props.model.searchPromiseState.error);
            return <div>{props.model.searchPromiseState.error}</div>;
          } else {
            return (
              <OptionsView
              />
            );
          }
    }
    
    //event handlers here (handle text changes, handle search initiation)

    //setTextBody är från textModel
    function handleTextChangeACB(value) {
        props.model.setTextBody(value);
    }


    
    // render search component
    return (
        <div>
          <StartView
            text={props.model.textInput?.text || ''} 
            searchTextEvent={handleTextChangeACB}
          />
          {renderSearchView()}
          <MenuView/> 
          </div>
      );
});