import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ReCAPTCHA from 'react-google-recaptcha';
import { apiLogin } from '../api';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isCaptchaVerified, setIsCaptchaVerified] = useState(false);
  const navigate = useNavigate();

  const RECAPTCHA_SITE_KEY = '6LePjxUsAAAAAMnf6JgMVdMvV8_u-oezlhnlNdY7'; 

  const handleCaptchaChange = (value) => {
    setIsCaptchaVerified(!!value); 
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(''); 

    if (!isCaptchaVerified) {
      setError('❌ Aviso: Por favor, marque o reCAPTCHA.');
      return;
    }

    const result = await apiLogin(email, password);

    if (result.success) {
      localStorage.setItem('authToken', result.token);
      alert('Login bem-sucedido! Redirecionando para o perfil...');
      navigate('/profile');
    } else {
      setError(`❌ Aviso: ${result.error}`);
    }
  };

  return (
    // Estilizado com classes CSS
    <div className="form-container">
      <h2>🔑 Login</h2>
      {error && <p className="error-message">{error}</p>}
      <form onSubmit={handleLogin}>
        <div className="input-group">
          <label>Email:</label>
          <input 
            type="email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            required 
            className="input-field"
          />
        </div>
        <div className="input-group">
          <label>Senha:</label>
          <input 
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            required 
            className="input-field"
          />
        </div>
        <div className="input-group recaptcha-group">
            <ReCAPTCHA
                sitekey={RECAPTCHA_SITE_KEY}
                onChange={handleCaptchaChange}
            />
        </div>
        <button type="submit" className="btn-success">
          Entrar
        </button>
      </form>
    </div>
  );
}

export default Login;