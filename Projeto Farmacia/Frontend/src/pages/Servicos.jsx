// src/pages/Servicos.jsx
import React from 'react';

// Estilos de exemplo
const serviceItemStyle = {
  border: '1px solid #ddd',
  padding: '15px',
  margin: '10px',
  borderRadius: '5px',
};

function Servicos() {
  return (
    <div style={{ padding: '20px' }}>
      <h2>Nossos Serviços</h2>
      <p>Oferecemos uma gama completa de serviços para cuidar de você:</p>
      
      <div className="lista-servicos">
        <div style={serviceItemStyle}>
          <h3>Aferição de Pressão</h3>
          <p>Monitoramento preciso da sua pressão arterial com equipamentos modernos.</p>
        </div>
        
        <div style={serviceItemStyle}>
          <h3>Aplicação de Injetáveis</h3>
          <p>Administração segura de medicamentos com profissionais qualificados.</p>
        </div>

        <div style={serviceItemStyle}>
          <h3>Testes de Glicemia</h3>
          <p>Verificação rápida dos seus níveis de glicose no sangue.</p>
        </div>

        <div style={serviceItemStyle}>
          <h3>Entrega em Domicílio</h3>
          <p>Receba seus medicamentos e produtos no conforto da sua casa.</p>
        </div>
      </div>
    </div>
  );
}

export default Servicos;