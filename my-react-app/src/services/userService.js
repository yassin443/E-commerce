import API from './api';

const userService = {
  /**
   * Récupère tous les utilisateurs (admin uniquement)
   */
  getAllUsers: async () => {
    const response = await API.get('/api/users');
    return response.data;
  },

  /**
   * Récupère un utilisateur par son ID
   */
  getUserById: async (id) => {
    const response = await API.get(`/api/users/${id}`);
    return response.data;
  },

  /**
   * Crée un nouvel utilisateur (admin uniquement)
   * @param {{ name: string, email: string, password: string }} userData
   */
  createUser: async (userData) => {
    const response = await API.post('/api/users', userData);
    return response.data;
  },

  /**
   * Met à jour les infos d'un utilisateur (name, email, password)
   * @param {string} id
   * @param {{ name?: string, email?: string, password?: string }} userData
   */
  updateUser: async (id, userData) => {
    const response = await API.put(`/api/users/${id}`, userData);
    return response.data;
  },

  /**
   * Met à jour uniquement le rôle d'un utilisateur
   * @param {string} id
   * @param {'user' | 'admin' | 'moderator'} role
   */
  updateUserRole: async (id, role) => {
    const response = await API.patch(`/api/users/${id}/role`, { role });
    return response.data;
  },

  /**
   * Supprime un utilisateur (admin uniquement)
   */
  deleteUser: async (id) => {
    const response = await API.delete(`/api/users/${id}`);
    return response.data;
  },
};

export default userService;