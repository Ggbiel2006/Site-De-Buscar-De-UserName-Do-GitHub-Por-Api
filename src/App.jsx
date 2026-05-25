import React, { useState } from 'react';
import './App.css';

function App() {
 
  const [formulario, setFormulario] = useState({
    username: '',
    nomeReal: '',
    bio: '',
    localizacao: ''
  });

 
  const handleChange = (e) => {
    setFormulario({
      ...formulario,
      [e.target.name]: e.target.value
    });
  };

  
  const buscarUsuarioGithub = async (usernameDigitado) => {
    
    if (usernameDigitado.length < 3) return; 

    try {
      const response = await fetch(`https://api.github.com/users/${usernameDigitado}`);
      const data = await response.json();

    
      setFormulario((prev) => ({
        ...prev,
        nomeReal: data.name || '',
        bio: data.bio || '',
        localizacao: data.location || ''
      }));
    } catch (error) {
      console.error("Erro ao buscar usuário:", error);
    }
  };

 
  return (
    <div className="container-pagina">
      <h1 className="titulo-topo">Atividade Prática - Integração de API</h1>
      <p className="subtitulo-topo">Buscador de perfis usando a API do GitHub</p>

      {/* O formulário em si */}
      <div className="formulario">
        <h2>Dados do Usuário</h2>

        <div className="campo">
          <label>Digite o Username:</label>
          <input
            type="text"
            name="username"
            placeholder="Ex: diego3g"
            value={formulario.username}
            onChange={(e) => {
              handleChange(e);
              buscarUsuarioGithub(e.target.value);
            }}
          />
        </div>

        <div className="campo">
          <label>Nome Real:</label>
          <input
            type="text"
            name="nomeReal"
            placeholder="Nome preenchido automaticamente"
            value={formulario.nomeReal}
            onChange={handleChange}
          />
        </div>

        <div className="campo">
          <label>Localização:</label>
          <input
            type="text"
            name="localizacao"
            placeholder="Localização preenchida automaticamente"
            value={formulario.localizacao}
            onChange={handleChange}
          />
        </div>

        <div className="campo">
          <label>Biografia:</label>
          <textarea
            name="bio"
            placeholder="Biografia do usuário"
            value={formulario.bio}
            onChange={handleChange}
            rows="3"
          />
        </div>
      </div>
    </div>
  );
} 

export default App; 