import StartView from "../views/startView.jsx"
import LoginView from "../views/loginView.jsx";
import { observer } from "mobx-react-lite";


export default 
observer(
    function Start(props){

    // function for conditional rendering?
    function renderSearchView(){
        if (!props.model.searchResultsPromiseState.promise) {
            return <div>No data</div>;
          } else if (!props.model.searchResultsPromiseState.data && !props.model.searchResultsPromiseState.error) {
            return <img src = "https://brfenergi.se/iprog/loading.gif" ></img>;
          } else if (!props.model.searchResultsPromiseState.data && props.model.searchResultsPromiseState.error) {
            console.log(props.model.searchResultsPromiseState.error);
            return <div>{props.model.searchResultsPromiseState.error}</div>;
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
          <LoginView/> 
          </div>
      );
});