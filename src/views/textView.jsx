// to be included in the optionsPresenter, will handle the text from the videos

import React, { useState, useEffect } from 'react';
import '/src/style.css'; 


export default function TextView(props){
return(
      <div className='textcontainer'>
        {props.textBody}

      </div>
)
}