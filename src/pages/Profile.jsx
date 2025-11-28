import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiGetProfile } from '../api';

function Profile() {
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      const authToken = localStorage.getItem('authToken');
      
      if (!authToken) {
        setError('❌ Aviso: Usuário não autenticado. Redirecionando para login...');
        setLoading(false);
        setTimeout(() => navigate('/'), 2000);
        return;
      }

      const result = await apiGetProfile(authToken);

      if (result.success) {
        setUserProfile(result.profile);
      } else {
        setError(`❌ ${result.error} Por favor, faça login novamente.`);
        localStorage.removeItem('authToken');
        setTimeout(() => navigate('/'), 2000);
      }
      setLoading(false);
    };

    fetchProfile();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    navigate('/');
  };

  if (loading) return <p className="loading-message">Carregando perfil...</p>;
  if (error) return <p className="error-message">{error}</p>;
  if (!userProfile) return <p className="info-message">Nenhum perfil encontrado.</p>;

  // DESESTRUTURANDO O NOVO CAMPO profile_pic
  const { name, idade, escolaridade, endereco, profile_pic } = userProfile;

  return (
    <div className="profile-container">
      
      {/* NOVO HEADER COM FOTO DE PERFIL */}
      <div className="profile-header">
        {profile_pic && (
          <img 
            src={profile_pic} 
            alt={`Foto de perfil de ${name}`} 
            className="profile-picture"
          />
        )}
        <h2>✅ Perfil do Usuário</h2>
        <p>Bem-vindo(a), **{name}**!</p>
      </div>
      
      <hr className="divider" />
      
      <div>
        <h3>Detalhes Pessoais</h3>
        <ul>
          <li>**Nome:** {name}</li>
          <li>**Idade:** {idade}</li>
          <li>**Escolaridade:** {escolaridade}</li>
        </ul>
      </div>
      
      <div className="profile-details">
        <h3>Endereço</h3>
        <ul>
          <li>**Rua:** {endereco.rua}</li>
          <li>**Bairro:** {endereco.bairro}</li>
          <li>**Cidade:** {endereco.cidade}</li>
        </ul>
      </div>

      <button onClick={handleLogout} className="btn-danger">
        Sair
      </button>
    </div>
  );
}

export default Profile;