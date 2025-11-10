// src/App.jsx
import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './components/Navbar';

// IMPORTANTE: Verifique se esta linha existe!
import './index.css'; 

function App() {
  return (
    <div>
      <Navbar />
      
      
      <main className="container">
        <Outlet />
      </main>
    </div>
  );
}

export default App;