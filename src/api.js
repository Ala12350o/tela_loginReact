import axios from 'axios';

const API_URL = 'http://localhost:3001/users';

export const apiLogin = async (email, password) => {
  try {
    const response = await axios.get(API_URL);
    const users = response.data;
    
    const user = users.find(
      u => u.email === email && u.password === password
    );
    
    if (user) {
      return { success: true, token: user.token };
    } else {
      return { success: false, error: 'Email ou senha incorretos.' };
    }
  } catch (err) {
    if (err.code === 'ERR_NETWORK') {
      return { success: false, error: 'A API está offline (Verifique o JSON Server na porta 3001).' };
    }
    return { success: false, error: 'Erro ao conectar com a API.' };
  }
};

export const apiGetProfile = async (token) => {
    try {
        const response = await axios.get(API_URL);
        const users = response.data;
        
        const user = users.find(u => u.token === token);
        
        if (user) {
            return { success: true, profile: user.profile };
        } else {
            return { success: false, error: 'Token inválido.' };
        }
    } catch (err) {
         if (err.code === 'ERR_NETWORK') {
            return { success: false, error: 'A API está offline.' };
         }
        return { success: false, error: 'Erro ao buscar dados do perfil.' };
    }
};