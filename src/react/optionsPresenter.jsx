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

        function setSentimentACB(text){
            props.model.getSentimentAnalysis(text);
          }

      
        function handleTextChangeACB(value) {
            props.model.setTextBody(value);
        }

        function handleSaveACB(textToSave) {
            // Implement the logic to save the text with the summary
            console.log("Saving text with summary:", textToSave);
            // Add your save logic here, such as updating MobX state or making an API call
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
        
                {/* Flex container for side-by-side layout */}
                <div className='optionsFlex'>
                    <div className='leftOptionsFlex'>
                    <TextView
                        textBody={props.model.textInput.text}
                    />
                    </div>
                    <div className='rightOptionsFlex'>
                    <OptionsView
                        onSummaryClick={setSummaryACB}
                        onSentimentClick={setSentimentACB}
                        saveTextWithSummary={handleSaveACB}
                />
                </div>
            </div>
      
            <MenuView />
            <LoginView />
          </div>)

    });
    
