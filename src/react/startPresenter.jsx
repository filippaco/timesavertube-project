import StartView from "../views/startView.jsx";
import { observer } from "mobx-react-lite";


export default 
observer(
    function Start(props){
    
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
          </div>
      );
});