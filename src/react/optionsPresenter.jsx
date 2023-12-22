import React from 'react';
import OptionsView from "../views/optionsView.jsx"
import TextView from "../views/textView.jsx"
import { observer } from "mobx-react-lite";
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

        return (
            <div>
                <TextView
                textBody={props.model.textInput.text}
                />
                
                <OptionsView 
                onSummaryClick={setSummaryACB}
                onSentimentClick={setSentimentACB}
                text={props.model.textInput?.text || ''}                 
                />

                <MenuView/>

                <LoginView/>

            </div>)

    });
    
