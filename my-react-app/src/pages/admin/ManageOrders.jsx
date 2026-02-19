import { useState, useEffect } from 'react';
import {
  Loader, Search, X, Trash2, ChevronDown, ChevronUp,
  Package, Clock, CheckCircle, Truck, XCircle, ShoppingBag
} from 'lucide-react';
import orderService from '../../services/orderService';

// ─── Statuts (correspondent exactement à l'enum du model) ────────────────────
const STATUSES = [
  { value: 'en_attente', label: 'En attente',  color: 'bg-yellow-100 text-yellow-700', icon: Clock        },
  { value: 'confirmee',  label: 'Confirmée',   color: 'bg-blue-100 text-blue-700',     icon: CheckCircle  },
  { value: 'expediee',   label: 'Expédiée',    color: 'bg-indigo-100 text-indigo-700', icon: Truck        },
  { value: 'livree',     label: 'Livrée',      color: 'bg-green-100 text-green-700',   icon: Package      },
  { value: 'annulee',    label: 'Annulée',     color: 'bg-red-100 text-red-700',       icon: XCircle      },
];

const getStatusInfo = (value) =>
  STATUSES.find((s) => s.value === value) || STATUSES[0];

// ─── Composant principal ──────────────────────────────────────────────────────
export default function ManageOrders() {
  const [orders, setOrders]         = useState([]);
  const [loading, setLoading]       = useState(true);
  const [error, setError]           = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);

  const [search, setSearch]         = useState('');
  const [filterStatus, setFilterStatus] = useState('');

  // Ligne dépliée pour voir les détails
  const [expandedId, setExpandedId] = useState(null);

  // Confirmation suppression
  const [deleteTarget, setDeleteTarget]   = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  // Statut en cours de changement (par ordre id)
  const [statusLoading, setStatusLoading] = useState(null);

  // ─── Fetch ─────────────────────────────────────────────────────────────────
  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await orderService.getAllOrders();
      setOrders(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors du chargement des commandes.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchOrders(); }, []);

  // ─── Flash ─────────────────────────────────────────────────────────────────
  const flash = (msg) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(null), 3500);
  };

  // ─── Changer le statut ─────────────────────────────────────────────────────
  const handleStatusChange = async (orderId, newStatus) => {
    try {
      setStatusLoading(orderId);
      await orderService.updateOrderStatus(orderId, newStatus);
      flash(`✓ Statut mis à jour : "${getStatusInfo(newStatus).label}"`);
      fetchOrders();
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors du changement de statut.');
    } finally {
      setStatusLoading(null);
    }
  };

  // ─── Supprimer ─────────────────────────────────────────────────────────────
  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      setDeleteLoading(true);
      await orderService.deleteOrder(deleteTarget._id);
      flash('✓ Commande supprimée avec succès !');
      setDeleteTarget(null);
      fetchOrders();
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors de la suppression.');
      setDeleteTarget(null);
    } finally {
      setDeleteLoading(false);
    }
  };

  // ─── Filtres ───────────────────────────────────────────────────────────────
  const filtered = orders.filter((o) => {
    const matchSearch =
      o._id.toLowerCase().includes(search.toLowerCase()) ||
      o.user?.name?.toLowerCase().includes(search.toLowerCase()) ||
      o.user?.email?.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus ? o.status === filterStatus : true;
    return matchSearch && matchStatus;
  });

  // ─── Stats ─────────────────────────────────────────────────────────────────
  const stats = STATUSES.map((s) => ({
    ...s,
    count: orders.filter((o) => o.status === s.value).length,
  }));

  const revenue = orders
    .filter((o) => o.status !== 'annulee')
    .reduce((acc, o) => acc + o.totalPrice, 0);

  // ─── Render ────────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">

        {/* ── En-tête ── */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Gestion des Commandes</h1>
          <p className="text-gray-500 mt-1">
            {orders.length} commande{orders.length !== 1 ? 's' : ''} au total
          </p>
        </div>

        {/* ── Notifications ── */}
        {successMsg && (
          <div className="mb-4 px-4 py-3 bg-green-50 border border-green-200 rounded-lg text-sm text-green-700 font-medium">
            {successMsg}
          </div>
        )}
        {error && (
          <div className="mb-4 px-4 py-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">
            {error}
          </div>
        )}

        {/* ── Stats ── */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
          {/* Chiffre d'affaires */}
          <div className="bg-white rounded-xl p-4 shadow-sm border-l-4 border-blue-500 col-span-2 sm:col-span-1 flex items-center justify-between lg:col-span-1">
            <div>
              <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">CA net</p>
              <p className="text-2xl font-bold text-blue-600 mt-1">{revenue.toFixed(2)} €</p>
            </div>
            <ShoppingBag className="text-blue-400" size={28} />
          </div>

          {/* Une card par statut */}
          {stats.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.value}
                onClick={() => setFilterStatus(filterStatus === s.value ? '' : s.value)}
                className={`bg-white rounded-xl p-4 shadow-sm cursor-pointer transition border-2 ${
                  filterStatus === s.value ? 'border-blue-400' : 'border-transparent'
                }`}
              >
                <p className="text-xs text-gray-500 font-medium uppercase tracking-wide truncate">
                  {s.label}
                </p>
                <div className="flex items-center justify-between mt-1">
                  <p className="text-2xl font-bold text-gray-800">{s.count}</p>
                  <Icon size={22} className="text-gray-400" />
                </div>
              </div>
            );
          })}
        </div>

        {/* ── Barre de recherche + filtre ── */}
        <div className="flex flex-col sm:flex-row gap-3 mb-5">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Rechercher par ID, nom ou email client…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-10 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-sm"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X size={16} />
              </button>
            )}
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-lg text-sm bg-white focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="">Tous les statuts</option>
            {STATUSES.map((s) => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </select>
        </div>

        {/* ── Tableau ── */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400">
            <Loader className="animate-spin mb-4" size={36} />
            <p>Chargement des commandes…</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400">
            <ShoppingBag size={56} className="mb-4 text-gray-300" />
            <p className="text-lg font-medium">Aucune commande trouvée</p>
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-100">
                <thead className="bg-gray-50">
                  <tr>
                    {['', 'ID', 'Client', 'Date', 'Articles', 'Total', 'Payée', 'Statut', 'Actions'].map((h) => (
                      <th
                        key={h}
                        className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filtered.map((order, i) => {
                    const statusInfo = getStatusInfo(order.status);
                    const StatusIcon = statusInfo.icon;
                    const isExpanded = expandedId === order._id;

                    return (
                      <>
                        <tr
                          key={order._id}
                          className={`hover:bg-gray-50 transition ${i % 2 === 0 ? '' : 'bg-gray-50/50'}`}
                        >
                          {/* Toggle détails */}
                          <td className="px-3 py-4">
                            <button
                              onClick={() => setExpandedId(isExpanded ? null : order._id)}
                              className="p-1 text-gray-400 hover:text-gray-700 transition rounded"
                            >
                              {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                            </button>
                          </td>

                          {/* ID raccourci */}
                          <td className="px-4 py-4">
                            <span className="text-xs font-mono text-gray-500 bg-gray-100 px-2 py-1 rounded">
                              #{order._id.slice(-8).toUpperCase()}
                            </span>
                          </td>

                          {/* Client */}
                          <td className="px-4 py-4">
                            <p className="text-sm font-semibold text-gray-900">
                              {order.user?.name || '—'}
                            </p>
                            <p className="text-xs text-gray-400">{order.user?.email || '—'}</p>
                          </td>

                          {/* Date */}
                          <td className="px-4 py-4 text-sm text-gray-500 whitespace-nowrap">
                            {new Date(order.createdAt).toLocaleDateString('fr-FR', {
                              day: '2-digit', month: 'short', year: 'numeric'
                            })}
                          </td>

                          {/* Nb articles */}
                          <td className="px-4 py-4 text-sm text-gray-600 text-center">
                            {order.orderItems?.reduce((acc, i) => acc + i.quantity, 0)}
                          </td>

                          {/* Total */}
                          <td className="px-4 py-4 text-sm font-bold text-gray-900 whitespace-nowrap">
                            {Number(order.totalPrice).toFixed(2)} €
                          </td>

                          {/* Payée */}
                          <td className="px-4 py-4">
                            <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                              order.isPaid
                                ? 'bg-green-100 text-green-700'
                                : 'bg-gray-100 text-gray-500'
                            }`}>
                              {order.isPaid ? 'Oui' : 'Non'}
                            </span>
                          </td>

                          {/* Statut — select */}
                          <td className="px-4 py-4">
                            {statusLoading === order._id ? (
                              <Loader size={16} className="animate-spin text-blue-500" />
                            ) : (
                              <div className="relative">
                                <span className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold rounded-full ${statusInfo.color}`}>
                                  <StatusIcon size={12} />
                                  {statusInfo.label}
                                </span>
                                <select
                                  value={order.status}
                                  onChange={(e) => handleStatusChange(order._id, e.target.value)}
                                  className="absolute inset-0 opacity-0 cursor-pointer w-full"
                                  title="Changer le statut"
                                >
                                  {STATUSES.map((s) => (
                                    <option key={s.value} value={s.value}>{s.label}</option>
                                  ))}
                                </select>
                              </div>
                            )}
                          </td>

                          {/* Actions */}
                          <td className="px-4 py-4">
                            <button
                              onClick={() => setDeleteTarget(order)}
                              className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                              title="Supprimer"
                            >
                              <Trash2 size={16} />
                            </button>
                          </td>
                        </tr>

                        {/* ── Ligne dépliée : détails commande ── */}
                        {isExpanded && (
                          <tr key={`${order._id}-expanded`} className="bg-blue-50/40">
                            <td colSpan={9} className="px-8 py-4">
                              <div className="grid sm:grid-cols-2 gap-6">

                                {/* Articles */}
                                <div>
                                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                                    Articles commandés
                                  </p>
                                  <div className="space-y-2">
                                    {order.orderItems?.map((item, idx) => (
                                      <div key={idx} className="flex items-center gap-3 bg-white rounded-lg p-3 border border-gray-100">
                                        {item.product?.image && (
                                          <img
                                            src={item.product.image}
                                            alt={item.product?.name}
                                            className="w-10 h-10 object-cover rounded-md border border-gray-100 flex-shrink-0"
                                            onError={(e) => { e.target.style.display = 'none'; }}
                                          />
                                        )}
                                        <div className="flex-1 min-w-0">
                                          <p className="text-sm font-medium text-gray-800 truncate">
                                            {item.product?.name || 'Produit supprimé'}
                                          </p>
                                          <p className="text-xs text-gray-400">
                                            {item.quantity} × {Number(item.price).toFixed(2)} €
                                          </p>
                                        </div>
                                        <p className="text-sm font-bold text-gray-700 whitespace-nowrap">
                                          {(item.quantity * item.price).toFixed(2)} €
                                        </p>
                                      </div>
                                    ))}
                                  </div>
                                </div>

                                {/* Adresse de livraison */}
                                <div>
                                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                                    Adresse de livraison
                                  </p>
                                  <div className="bg-white rounded-lg p-4 border border-gray-100 text-sm space-y-1">
                                    <p className="font-semibold text-gray-800">
                                      {order.shippingAddress?.fullName}
                                    </p>
                                    <p className="text-gray-600">{order.shippingAddress?.address}</p>
                                    <p className="text-gray-600">{order.shippingAddress?.city}</p>
                                    <p className="text-gray-600">📞 {order.shippingAddress?.phone}</p>
                                  </div>
                                </div>
                              </div>
                            </td>
                          </tr>
                        )}
                      </>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ══ Modal confirmation suppression ══ */}
        {deleteTarget && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
            onClick={() => setDeleteTarget(null)}
          >
            <div
              className="bg-white rounded-2xl p-8 w-full max-w-md shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="text-xl font-bold text-gray-800 mb-3">
                🗑 Supprimer la commande ?
              </h2>
              <p className="text-gray-500 mb-2 text-sm">
                Commande <span className="font-mono font-semibold text-gray-700">
                  #{deleteTarget._id.slice(-8).toUpperCase()}
                </span> de <strong>{deleteTarget.user?.name}</strong>
              </p>
              {deleteTarget.status !== 'annulee' && (
                <div className="bg-orange-50 border border-orange-200 rounded-lg px-4 py-3 mb-4 text-sm text-orange-700">
                  ⚠️ Le stock des articles sera automatiquement restitué.
                </div>
              )}
              <p className="text-gray-400 text-sm mb-6">Cette action est irréversible.</p>
              <div className="flex gap-3 justify-end">
                <button
                  onClick={() => setDeleteTarget(null)}
                  className="px-5 py-2.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium transition text-sm"
                >
                  Annuler
                </button>
                <button
                  onClick={handleDelete}
                  disabled={deleteLoading}
                  className="px-5 py-2.5 rounded-lg bg-red-600 hover:bg-red-700 disabled:bg-red-300 text-white font-semibold transition text-sm"
                >
                  {deleteLoading ? 'Suppression…' : 'Supprimer'}
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}