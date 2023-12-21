import StartView from "../views/startView.jsx";
import { observer } from "mobx-react-lite";


export default 
observer(
    function Start(props){
    
    //setTextBody är från textModel
    function handleTextChangeACB(value) {
        props.model.setTextBody(value);
    }

<<<<<<< Updated upstream
=======
    function handleStartClickACB(text){
      props.model.handleURL(text);
    }

    function checkURLstateACB(url){
      props.model.checkURL(url);
    }
>>>>>>> Stashed changes
    
    // render search component
    return (
        <div>
          <StartView
            text={props.model.textInput?.text || ''} 
            urlState = {props.model.goodUrl}
            searchTextEvent={handleTextChangeACB}
<<<<<<< Updated upstream
=======
            onStartClick={handleStartClickACB}
            checkURLEvent={checkURLstateACB}
>>>>>>> Stashed changes
          />
          </div>
      );
});