import React, { useState } from 'react';
import './style.css';

function Dropdown({ options }) {
    const [isOpen, setIsOpen] = useState(false);
  
    const toggleDropdown = () => {
      setIsOpen(!isOpen);
    };
  
    return (
      <div className="dropdown-container">
        <button onClick={toggleDropdown} className="dropdown-button">
          Options
        </button>
        {isOpen && (
          <ul className="dropdown-menu">
            {options.map((option, index) => (
              <li key={index}>
                <Link to={option.path}>{option.label}</Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  }
  
  export default Dropdown;