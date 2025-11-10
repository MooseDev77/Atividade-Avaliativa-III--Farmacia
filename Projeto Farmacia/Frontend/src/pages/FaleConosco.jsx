// src/pages/FaleConosco.jsx
import React, { useState } from 'react';
import axios from 'axios';

function FaleConosco() {
  // 1. Estados para os campos do formulário
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: '',
    mensagem: '',
  });

  // 2. Estados de UI (loading, erro, sucesso)
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  // 3. Validação (simples)
  const [formErrors, setFormErrors] = useState({});

  const validateForm = () => {
    const errors = {};
    if (!formData.nome) errors.nome = 'Nome é obrigatório';
    if (!formData.email) {
      errors.email = 'E-mail é obrigatório';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'E-mail inválido';
    }
    if (!formData.mensagem) errors.mensagem = 'Mensagem é obrigatória';
    // Adicione validação de telefone se desejar

    setFormErrors(errors);
    return Object.keys(errors).length === 0; // Retorna true se não houver erros
  };

  // 4. Handler para atualizar o estado
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  // 5. Handler de envio 
  const handleSubmit = async (e) => {
    e.preventDefault(); // Impede o recarregamento da página

    // Resetar estados
    setIsLoading(true);
    setError(null);
    setSuccess(null);
    setFormErrors({});

    // Validar
    if (!validateForm()) {
      setIsLoading(False);
      return; // Para a execução se o formulário for inválido
    }

    try {
      // Chamar a API (back-end)
      const response = await axios.post('http://localhost:3001/api/contatos', formData);

      // Sucesso
      setIsLoading(false);
      setSuccess(response.data.message || 'Mensagem enviada com sucesso!');
      // Limpar o formulário
      setFormData({ nome: '', email: '', telefone: '', mensagem: '' });

    } catch (apiError) {
      // Erro
      setIsLoading(false);
      setError(apiError.response?.data?.error || 'Erro ao enviar. Tente novamente.');
      console.error('Erro na API:', apiError);
    }
  };

  return (
    <div>
      <h2>Fale Conosco</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="nome">Nome:</label>
          <input
            type="text"
            id="nome"
            name="nome"
            value={formData.nome}
            onChange={handleChange}
          />
          {formErrors.nome && <span style={{ color: 'red' }}>{formErrors.nome}</span>}
        </div>

        <div>
          <label htmlFor="email">E-mail:</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
          {formErrors.email && <span style={{ color: 'red' }}>{formErrors.email}</span>}
        </div>

        <div>
          <label htmlFor="telefone">Telefone (com DDD):</label>
          <input
            type="tel"
            id="telefone"
            name="telefone"
            value={formData.telefone}
            onChange={handleChange}
          />
        </div>

        <div>
          <label htmlFor="mensagem">Mensagem:</label>
          <textarea
            id="mensagem"
            name="mensagem"
            value={formData.mensagem}
            onChange={handleChange}
          />
          {formErrors.mensagem && <span style={{ color: 'red' }}>{formErrors.mensagem}</span>}
        </div>

        <button type="submit" disabled={isLoading}>
          {isLoading ? 'Enviando...' : 'Enviar'}
        </button>
      </form>

      {/* Feedback para o usuário */}
      {success && <p style={{ color: 'green' }}>{success}</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  );
}

export default FaleConosco;