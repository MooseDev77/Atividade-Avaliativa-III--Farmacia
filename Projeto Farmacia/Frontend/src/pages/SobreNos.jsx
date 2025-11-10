// src/pages/SobreNos.jsx
import React from 'react';

const sectionStyle = {
  marginTop: '20px',
  paddingBottom: '20px',
  borderBottom: '1px solid #eee',
};

function SobreNos() {
  return (
    <div style={{ padding: '20px' }}>
      <h2>Sobre a Farmácia De Outro Mundo</h2>
      <p>
        Desde 2005, nos dedicamos a oferecer o melhor atendimento e os 
        produtos farmacêuticos da mais alta qualidade para nossa comunidade.
      </p>

      <div style={sectionStyle}>
        <h3>Missão</h3>
        <p>
          Promover a saúde e o bem-estar de nossos clientes através de um 
          atendimento farmacêutico excepcional, ético e humanizado.
        </p>
      </div>

      <div style={sectionStyle}>
        <h3>Visão</h3>
        <p>
          Ser a farmácia de referência na região, reconhecida pela 
          confiança, inovação e excelência no cuidado ao cliente.
        </p>
      </div>

      <div style={sectionStyle}>
        <h3>Valores</h3>
        <ul>
          <li>Ética e Transparência</li>
          <li>Compromisso com o Cliente</li>
          <li>Qualidade e Segurança</li>
          <li>Inovação Contínua</li>
        </ul>
      </div>
    </div>
  );
}

export default SobreNos;