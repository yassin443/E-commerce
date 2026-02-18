

const API_URL = 'http://localhost:5000'; 

/**
 * Tous les users (ADMIN)
 * GET /api/users
 */
export const getAllUsers = async (token) => {
  const response = await fetch(API_URL, {
    headers: { 'Authorization': `Bearer ${token}` }
  });
  if (!response.ok) throw new Error('Erreur chargement utilisateurs');
  return response.json();
};

/**
 * Un user par ID (ADMIN)
 * GET /api/users/:id
 */
export const getUserById = async (id, token) => {
  const response = await fetch(`${API_URL}/${id}`, {
    headers: { 'Authorization': `Bearer ${token}` }
  });
  if (!response.ok) throw new Error('Utilisateur non trouvé');
  return response.json();
};

/**
 * Créer un user (ADMIN)
 * POST /api/users
 * Body: { name, email, password }
 */
export const createUser = async (userData, token) => {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(userData)
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Erreur création');
  return data;
};

/**
 * Modifier un user (ADMIN)
 * PUT /api/users/:id
 * Body: { name?, email?, password? }
 */
export const updateUser = async (id, userData, token) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(userData)
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Erreur mise à jour');
  return data;
};

/**
 * Changer le rôle d'un user (ADMIN)
 * PUT /api/users/:id/role
 * Body: { role: 'user' | 'admin' | 'moderator' }
 */
export const updateUserRole = async (id, role, token) => {
  const response = await fetch(`${API_URL}/${id}/role`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({ role })
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Erreur changement rôle');
  return data;
};

/**
 * Supprimer un user (ADMIN)
 * DELETE /api/users/:id
 */
export const deleteUser = async (id, token) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
    headers: { 'Authorization': `Bearer ${token}` }
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Erreur suppression');
  return data;
};

export default { getAllUsers, getUserById, createUser, updateUser, updateUserRole, deleteUser };