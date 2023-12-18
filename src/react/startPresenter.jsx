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
            
          <LoginView/> 
          </div>
      );
});