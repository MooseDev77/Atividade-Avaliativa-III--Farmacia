// src/main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import App from './App.jsx';
import Home from './pages/Home.jsx';
import Servicos from './pages/Servicos.jsx';
import SobreNos from './pages/SobreNos.jsx';
import FaleConosco from './pages/FaleConosco.jsx';
import './index.css'; // CSS global

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        {/* O "App" agora serve como layout principal */}
        <Route path="/" element={<App />}>
          <Route index element={<Home />} /> {/* Página inicial */}
          <Route path="servicos" element={<Servicos />} />
          <Route path="sobre-nos" element={<SobreNos />} />
          <Route path="fale-conosco" element={<FaleConosco />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
);