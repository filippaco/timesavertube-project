import StartView from "../views/startView.jsx"
import LoginView from "../views/loginView.jsx";
import { observer } from "mobx-react-lite";


export default 
observer(
    function Start(props){

    // function for conditional rendering?
    function renderSearchView(){
        
    }
    
    //event handlers here (handle text changes, handle search initiation)

    function handleTextChangeACB(value) {
        // Call the provided event handler with the new text
        props.model.setSearchQuery(value);
    }

    function handleSearchNowACB() {
        props.model.doSearch(props.model.searchParams);
    }


    
    // render search component
    return (
        <div>
          <StartView
            text={props.model.searchParams.query}
            searchTextEvent={handleTextChangeACB}
            searchNowEvent={handleSearchNowACB}
          />
            
          <LoginView/> 
          </div>
      );
});