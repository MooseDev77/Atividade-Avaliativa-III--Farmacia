
import React from 'react';


const heroStyle = {
  backgroundColor: '#e0f7fa', 
  padding: '60px 20px',
  textAlign: 'center',
  borderRadius: '8px',
  margin: '20px',
};

function Home() {
  return (
    <div className="home-container">
      {/* Componente Hero (Banner) */}
      <div style={heroStyle}>
        <h1>Bem-vindo à Farmácia De outro Mundo</h1>
        <p>Sua saúde e bem-estar são nossa prioridade.</p>
        <button>Veja Nossos Serviços</button>
      </div>

      {/* Outras seções da Home */}
      <section style={{ padding: '20px', textAlign: 'center' }}>
        <h2>Sobre Nós</h2>
        <p>
          Conheça nossa história e compromisso com a comunidade.
          Oferecemos um atendimento humanizado e os melhores produtos.
        </p>
        {/* Você pode usar o <Link> do react-router-dom para levar à página "Sobre Nós" */}
        {/* <Link to="/sobre-nos">Saiba Mais</Link> */}
      </section>
    </div>
  );
}

export default Home;