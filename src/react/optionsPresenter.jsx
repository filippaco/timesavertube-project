import React, { useState } from 'react';
import OptionsView from "../views/optionsView.jsx"
import TextView from "../views/textView.jsx"
import { observer } from "mobx-react-lite";
import NavigationView from '../views/navigationView.jsx';
import MenuView from '../views/menuView.jsx';
import LoginView from '../views/loginView.jsx';
import { saveToFirebase } from "../firebaseModel";




export default 
observer(
    function Options(props){

        function setSummaryACB(text){
        return props.model.setTextSummary(text)
        }

        function setSentimentACB(text){
            props.model.getSentimentAnalysis(text);
          }

      
        function handleTextChangeACB(value) {
            props.model.setTextBody(value);
        }
        function handleSaveACB(textToSave) {
            // Here you would implement the actual save logic
            console.log("Saving text with summary:", textToSave);
            // For example, calling the Firebase function:
            saveToFirebase({ text: textToSave })
              .then(() => {
                // Handle successful save
              })
              .catch(error => {
                // Handle any errors
              });
          }

        function handleStartClickACB(text){
            props.model.handleURL(text);
          }
    


        return (
            <div>
                <NavigationView
                text={props.model.textInput?.text || ''} 
                searchTextEvent={handleTextChangeACB}
                onStartClick={handleStartClickACB}
                />

                <TextView
                textBody={props.model.textInput.text}
                />
                
                <OptionsView 
                onSummaryClick={setSummaryACB}
                onSentimentClick={setSentimentACB}
                saveTextWithSummary={handleSaveACB} 
                text={props.model.textInput?.text || ''}                 
                />

                <MenuView/>

                <LoginView/>

            </div>)

    });
    
