import StartView from "../views/startView.jsx"
import { observer } from "mobx-react-lite";


export default 
observer(
    function Start(props){

    // function for conditional rendering?

    
    //event handlers here (handle text changes, handle search initiation)

    function handleTextChangeACB(value) {
        // Call the provided event handler with the new text
        props.model.setSearchQuery(value);
    }

    function handleSearchNowACB() {
        props.model.doSearch(props.model.searchParams);
    }

    function renderLoginACB(){
        return <LoginView/>
    }
    
    // render search component
    return (
        <div>
          <StartView
            text={props.model.searchParams.query}
            searchTextEvent={handleTextChangeACB}
            searchNowEvent={handleSearchNowACB}
          />
            
          {renderLoginACB} 
          </div>
      );
});