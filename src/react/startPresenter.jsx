import StartView from "../views/startView.jsx";
import LoginView from "../views/loginView.jsx";
import { observer } from "mobx-react-lite";
import MenuView from "../views/menuView.jsx";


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
<<<<<<< Updated upstream
          {renderSearchView()}
          <MenuView/>
=======
          <MenuView isLoggedIn={props.isLoggedIn} />
>>>>>>> Stashed changes
          <LoginView/>
          </div>
      );
});