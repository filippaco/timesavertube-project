import React, { useState, useEffect } from 'react';



function MenuView(props) {

    const {isLoggedIn} = props;
    const [isOpen, setIsOpen] = useState(false);


    function aboutACB() {
        window.location.hash = '/about';
      }
    
      const toggleDropdown = () => {
        setIsOpen(!isOpen);
      };

    const options = (
        <div className="dropdown-menu">
            <a href={props.isLoggedIn ? "#/saved" : "#/"} className="homeButton">
            {props.isLoggedIn ? "Saved" : "Home"}
            </a>      
            <a href="#/about" className="aboutButton">
            About
            </a>     
        </div>
    )

    return (
    <div className="navigation-container">
        <div className="dropdown-container">
            <button onClick={toggleDropdown} className="dropdown-button">
            Menu
            </button>
            {isOpen && <div className="dropdown-menu">{options}</div>}
        </div>
      </div>

  );

}

export default MenuView;