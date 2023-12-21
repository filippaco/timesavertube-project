import React, { useState } from 'react';
import OptionsView from "../views/optionsView.jsx"
import TextView from "../views/textView.jsx"
import { observer } from "mobx-react-lite";
import NavigationView from '../views/navigationView.jsx';
import MenuView from '../views/menuView.jsx';
import LoginView from '../views/loginView.jsx';



export default 
observer(
    function Options(props){

        function setSummaryACB(text){
        return props.model.setTextSummary(text)
      }

      
    function handleTextChangeACB(value) {
        props.model.setTextBody(value);
    }


        return (
            <div>
                <NavigationView
                text={props.model.textInput?.text || ''} 
                searchTextEvent={handleTextChangeACB}
                />

                <TextView
                textBody={props.model.textInput.text}
                />
                
                <OptionsView 
                onSummaryClick={setSummaryACB}
                />

                <MenuView isLoggedIn={props.isLoggedIn}/>

                <LoginView/>

            </div>)

    });
    
