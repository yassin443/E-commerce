import API from './api';


export const register = async (userData) => {
  try {
    const response = await API.post('/auth/register', userData);
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || 'Erreur lors de l\'inscription';
  }
};


export const login = async (email, password) => {
  try {
    const response = await API.post('/auth/login', { email, password });
    
    
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
    }
    
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || 'Email ou mot de passe incorrect';
  }
};

// Déconnexion
export const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  window.location.href = '/login';
};


export const isAuthenticated = () => {
  return !!localStorage.getItem('token');
};


export const getCurrentUser = () => {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
};


export const isAdmin = () => {
  const user = getCurrentUser();
  return user?.role === 'admin';
};