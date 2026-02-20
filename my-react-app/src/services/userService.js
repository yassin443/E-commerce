import API from './api';

const userService = {
  // GET /users/admin → tous les users
  getAllUsers: async () => {
    const response = await API.get('/users/admin');
    return response.data;
  },

  getUserById: async (id) => {
    const response = await API.get(`/users/${id}`);
    return response.data;
  },

  updateUser: async (id, userData) => {
    const response = await API.put(`/users/${id}`, userData);
    return response.data;
  },

  // PUT /users/role/:id (pas PATCH /users/:id/role)
  updateUserRole: async (id, role) => {
    const response = await API.put(`/users/role/${id}`, { role });
    return response.data;
  },

  deleteUser: async (id) => {
    const response = await API.delete(`/users/${id}`);
    return response.data;
  },
};

export default userService;