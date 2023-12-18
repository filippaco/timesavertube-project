import React, { useState } from 'react';
import OptionsView from "../views/optionsView.jsx"
import SearchBarView from "../views/searchBarView.jsx"

import { observer } from "mobx-react-lite";

import TextView from "../views/textView.jsx"


export default function Options(props){
    //tänker att knappen ska kalla på setTextSummary som finns i textModel, o att det då ändrar texten som displayas i textview?
    function setSummaryACB(text){
        return props.model.setTextSummary(text)
      }

        return (
            <div>
        <TextView
        textBody={props.model.textInput.text}
        />
        
        <OptionsView 
        onSummaryClick={setSummaryACB}
        />
        </div>)
    }
    
