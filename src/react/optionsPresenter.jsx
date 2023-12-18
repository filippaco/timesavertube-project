import React, { useState } from 'react';
import OptionsView from "../views/optionsView.jsx"
import SearchBarView from "../views/searchBarView.jsx"

import { observer } from "mobx-react-lite";

import TextView from "../views/textView.jsx"



export default 
observer(
    function Options(props){
        
        // Some function for conditional rendering ?

        // event handlers 
        
        function handleTextChangeACB(value) {
            // Call the provided event handler with the new text
            props.model.setSearchQuery(value);
        }
    
        function handleSearchNowACB() {
            props.model.doSearch(props.model.searchParams);
        }


        return (
            <div>
                <SearchBarView
              text={props.model.searchParams.query}
              searchTextEvent={handleTextChangeACB}
              searchNowEvent={handleSearchNowACB}
            />

                <OptionsView/>;
            </div>
        )
    });