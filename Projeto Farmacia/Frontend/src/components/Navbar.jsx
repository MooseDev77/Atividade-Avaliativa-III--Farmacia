
import React from 'react';
import { Link } from 'react-router-dom';


import './Navbar.css'; 

function Navbar() {
  return (
    
    <nav className="navbar-bg">
      
     
      <div className="navbar-container">
        <Link to="/">Home</Link>
        <Link to="/servicos">Serviços</Link>
        <Link to="/sobre-nos">Sobre Nós</Link>
        <Link to="/fale-conosco">Fale Conosco</Link>
      </div>
    </nav>
  );
}

export default Navbar;