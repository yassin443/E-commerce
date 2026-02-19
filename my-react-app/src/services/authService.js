import API from './api';

export const register = async (userData) => {
  try {
    const response = await API.post('/auth/register', userData);
    return response.data;
  } catch (error) {
    // ✅ On relance l'erreur axios complete pour que le catch de Register.jsx
    //    puisse lire err.response?.data?.message
    throw error;
  }
};

export const login = async (email, password) => {
  try {
    const response = await API.post('/auth/login', { email, password });

    // Sauvegarde dans localStorage (le contexte AuthContext est mis a jour
    // par Login.jsx qui appelle useAuth().login() apres cette fonction)
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
    }

    return response.data;
  } catch (error) {
    // ✅ Idem : on relance l'erreur axios complete
    throw error;
  }
};

// Deconnexion — utilisee uniquement si besoin en dehors du contexte React
// Depuis les composants, utiliser useAuth().logout() a la place
export const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  window.location.href = '/login';
};

// Helpers — en doublon avec AuthContext mais utiles en dehors de React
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