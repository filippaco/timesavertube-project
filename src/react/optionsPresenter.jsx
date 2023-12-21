import React, { useState } from 'react';
import OptionsView from "../views/optionsView.jsx"
import TextView from "../views/textView.jsx"
import { observer } from "mobx-react-lite";
import NavigationView from '../views/navigationView.jsx';


export default 
observer(
    function Options(props){

        function setSummaryACB(text){
        return props.model.setTextSummary(text)
      }

      
    function handleTextChangeACB(value) {
        props.model.setTextBody(value);
    }

    function handleStartClickACB(text){
        props.model.handleURL(text);
      }


        return (
            <div>
                <NavigationView
                text={props.model.textInput?.text} 
                searchTextEvent={handleTextChangeACB}
                onStartClick={handleStartClickACB}
                />

                <TextView
                textBody={props.model.textInput.text}
                />
                
                <OptionsView 
                onSummaryClick={setSummaryACB}
                />

            </div>)

    });
    
