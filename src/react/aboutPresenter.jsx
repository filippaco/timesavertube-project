import React from 'react';
import AboutView from "../views/aboutView.jsx";
import MenuView from '../views/menuView.jsx';

function About() {
  return(
    <div>
        <AboutView/>
        <MenuView isLoggedIn={props.isLoggedIn} />
    </div>

  )
}

export default About;
