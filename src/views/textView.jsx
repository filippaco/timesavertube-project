// to be included in the optionsPresenter, will handle the text from the videos

import React, { useState, useEffect } from 'react';
import '/src/style.css'; 
import timesavertube from '/src/logo.png'


export default function TextView(props){
return(
    <div className='layoutFlex'>
           <img
        src={timesavertube} 
        className="smallLogo"
        />
  
      <div className='leftSide'>
        {props.textBody}
      </div>

      </div>
)
}