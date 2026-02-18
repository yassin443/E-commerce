import { useState, useEffect } from 'react';
import { Users, Trash2, Edit, Plus, Search, X, Loader, Shield, User, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import userService from '../../services/userService';

// Rôles valides selon ton controller
const VALID_ROLES = ['user', 'admin', 'moderator'];

const EMPTY_FORM = { name: '', email: '', password: '' };

// Badge couleur selon le rôle
const RoleBadge = ({ role }) => {
  const styles = {
    admin:     'bg-red-100 text-red-700',
    moderator: 'bg-purple-100 text-purple-700',
    user:      'bg-gray-100 text-gray-600'
  };
  return (
    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${styles[role] || styles.user}`}>
      {role}
    </span>
  );
};

const ManageUsers = () => {
  const { user: currentUser } = useAuth();
  const [users, setUsers]       = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [search, setSearch]     = useState('');
  const [showModal, setShowModal]   = useState(false);
  const [editMode, setEditMode]     = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm]         = useState(EMPTY_FORM);

  useEffect(() => { fetchUsers(); }, []);

  // Filtrage local
  useEffect(() => {
    const q = search.toLowerCase();
    setFiltered(
      q ? users.filter(u =>
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.role.toLowerCase().includes(q)
      ) : users
    );
  }, [search, users]);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const data = await userService.getAllUsers();
      setUsers(data);
    } catch {
      alert('Erreur lors du chargement des utilisateurs');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  // Créer ou modifier un user
  // Controller attendu : { name, email, password }
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (editMode) {
        // On exclut _id du payload envoyé au backend
        const { _id, ...payload } = form;
        if (!payload.password) delete payload.password; // vide = pas de changement
        await userService.updateUser(form._id, payload);
        alert('Utilisateur mis à jour !');
      } else {
        // POST /api/users — name, email, password obligatoires
        await userService.createUser(form);
        alert('Utilisateur créé !');
      }
      fetchUsers();
      resetForm();
    } catch (error) {
      alert(error.message || 'Erreur');
    } finally {
      setSubmitting(false);
    }
  };

  // Changer le rôle directement depuis le select du tableau
  // PUT /api/users/:id/role — { role }
  const handleRoleChange = async (userId, newRole, userName) => {
    if (!window.confirm(`Changer le rôle de "${userName}" en "${newRole}" ?`)) return;
    try {
      await userService.updateUserRole(userId, newRole);
      fetchUsers();
    } catch (error) {
      alert(error.message || 'Erreur changement de rôle');
    }
  };

  const handleEdit = (u) => {
    setForm({
      _id:      u._id,
      name:     u.name  || '',
      email:    u.email || '',
      password: ''  // Vide - on ne montre jamais le vrai mdp
    });
    setEditMode(true);
    setShowModal(true);
  };

  // DELETE /api/users/:id
  const handleDelete = async (id, name) => {
    if (id === currentUser?._id) {
      return alert('Vous ne pouvez pas supprimer votre propre compte !');
    }
    if (!window.confirm(`Supprimer "${name}" ? Cette action est irréversible.`)) return;
    try {
      await userService.deleteUser(id);
      fetchUsers();
    } catch (error) {
      alert(error.message || 'Erreur suppression');
    }
  };

  const resetForm = () => {
    setForm(EMPTY_FORM);
    setEditMode(false);
    setShowModal(false);
    setShowPassword(false);
  };

  if (loading) return (
    <div className="flex justify-center items-center min-h-screen">
      <Loader className="animate-spin text-blue-600" size={40} />
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">

        {/* En-tête */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Gestion des Utilisateurs</h1>
            <p className="text-gray-500 mt-1">{users.length} utilisateurs au total</p>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition shadow-lg"
          >
            <Plus size={20} />
            Ajouter un Utilisateur
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl p-5 shadow-sm border-l-4 border-blue-500 flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total</p>
              <p className="text-3xl font-bold text-gray-800">{users.length}</p>
            </div>
            <Users className="text-blue-500" size={36} />
          </div>
          <div className="bg-white rounded-xl p-5 shadow-sm border-l-4 border-red-500 flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Admins</p>
              <p className="text-3xl font-bold text-gray-800">
                {users.filter(u => u.role === 'admin').length}
              </p>
            </div>
            <Shield className="text-red-500" size={36} />
          </div>
          <div className="bg-white rounded-xl p-5 shadow-sm border-l-4 border-purple-400 flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Modérateurs</p>
              <p className="text-3xl font-bold text-gray-800">
                {users.filter(u => u.role === 'moderator').length}
              </p>
            </div>
            <Shield className="text-purple-400" size={36} />
          </div>
          <div className="bg-white rounded-xl p-5 shadow-sm border-l-4 border-gray-400 flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Users</p>
              <p className="text-3xl font-bold text-gray-800">
                {users.filter(u => u.role === 'user').length}
              </p>
            </div>
            <User className="text-gray-400" size={36} />
          </div>
        </div>

        {/* Recherche */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Rechercher par nom, email ou rôle..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-10 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
          />
          {search && (
            <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
              <X size={18} />
            </button>
          )}
        </div>

        {/* Tableau */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-100">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Utilisateur</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Email</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Rôle</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Changer rôle</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Créé le</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="px-6 py-12 text-center text-gray-400">
                      <Users className="mx-auto mb-3 text-gray-300" size={48} />
                      <p className="text-lg font-medium">Aucun utilisateur trouvé</p>
                    </td>
                  </tr>
                ) : filtered.map((u) => (
                  <tr
                    key={u._id}
                    className={`hover:bg-gray-50 transition ${u._id === currentUser?._id ? 'bg-blue-50' : ''}`}
                  >
                    {/* Avatar + Nom */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center font-bold text-blue-600 text-sm flex-shrink-0">
                          {u.name?.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-gray-900">{u.name}</p>
                          {u._id === currentUser?._id && (
                            <p className="text-xs text-blue-500">Vous</p>
                          )}
                        </div>
                      </div>
                    </td>

                    {/* Email */}
                    <td className="px-6 py-4 text-sm text-gray-600">{u.email}</td>

                    {/* Badge rôle actuel */}
                    <td className="px-6 py-4">
                      <RoleBadge role={u.role} />
                    </td>

                    {/* Select pour changer le rôle — PUT /api/users/:id/role */}
                    <td className="px-6 py-4">
                      {u._id !== currentUser?._id ? (
                        <select
                          value={u.role}
                          onChange={(e) => handleRoleChange(u._id, e.target.value, u.name)}
                          className="text-sm border border-gray-200 rounded-lg px-2 py-1 focus:ring-2 focus:ring-blue-500"
                        >
                          {VALID_ROLES.map(role => (
                            <option key={role} value={role}>{role}</option>
                          ))}
                        </select>
                      ) : (
                        <span className="text-xs text-gray-400">—</span>
                      )}
                    </td>

                    {/* Date */}
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {u.createdAt
                        ? new Date(u.createdAt).toLocaleDateString('fr-FR')
                        : '—'}
                    </td>

                    {/* Actions */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleEdit(u)}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                          title="Modifier"
                        >
                          <Edit size={18} />
                        </button>
                        <button
                          onClick={() => handleDelete(u._id, u.name)}
                          disabled={u._id === currentUser?._id}
                          className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition disabled:opacity-30 disabled:cursor-not-allowed"
                          title={u._id === currentUser?._id ? 'Impossible de supprimer son propre compte' : 'Supprimer'}
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Modal Créer / Modifier */}
        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl">

              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b">
                <h2 className="text-xl font-bold text-gray-800">
                  {editMode ? '✏️ Modifier l\'utilisateur' : '➕ Créer un utilisateur'}
                </h2>
                <button onClick={resetForm} className="text-gray-400 hover:text-gray-600">
                  <X size={24} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-4">

                {/* Nom */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Nom <span className="text-red-500">*</span>
                  </label>
                  <input
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Nom complet"
                    required
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="email@exemple.com"
                    required
                  />
                </div>

                {/* Password */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Mot de passe
                    {!editMode && <span className="text-red-500"> *</span>}
                    {editMode && (
                      <span className="text-gray-400 font-normal text-xs ml-1">
                        (laisser vide = pas de changement)
                      </span>
                    )}
                  </label>
                  <div className="relative">
                    <input
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      value={form.password}
                      onChange={handleChange}
                      className="w-full px-4 py-2 pr-10 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder={editMode ? 'Laisser vide pour conserver' : 'Mot de passe'}
                      required={!editMode}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                {/* Boutons */}
                <div className="flex gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white py-3 rounded-lg font-semibold transition flex items-center justify-center gap-2"
                  >
                    {submitting
                      ? <><Loader size={18} className="animate-spin" /> En cours...</>
                      : editMode ? 'Mettre à jour' : 'Créer'}
                  </button>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold transition"
                  >
                    Annuler
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default ManageUsers;