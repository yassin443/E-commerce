import { useState, useEffect } from 'react';
import { Package, Trash2, Eye, Filter } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import * as orderService from '../../services/orderService';

const ManageOrders = () => {
  const [orders, setOrders] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const { user } = useAuth();

  // Charger les commandes
  useEffect(() => {
    loadOrders();
  }, []);

  // Filtrer les commandes
  useEffect(() => {
    if (statusFilter === 'all') {
      setFilteredOrders(orders);
    } else {
      setFilteredOrders(orders.filter(order => order.status === statusFilter));
    }
  }, [statusFilter, orders]);

  const loadOrders = async () => {
    try {
      setLoading(true);
      const data = await orderService.getAllOrders(user?.token);
      setOrders(data);
      setFilteredOrders(data);
    } catch (error) {
      alert('Erreur lors du chargement des commandes');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    if (!window.confirm(`Changer le statut en "${newStatus}" ?`)) return;

    try {
      await orderService.updateOrderStatus(orderId, newStatus, user?.token);
      loadOrders();
      alert('Statut mis à jour !');
    } catch (error) {
      alert(error.message);
    }
  };

  const handleDelete = async (orderId) => {
    if (!window.confirm('Supprimer cette commande ? Le stock sera restauré.')) return;

    try {
      await orderService.deleteOrder(orderId, user?.token);
      loadOrders();
      alert('Commande supprimée !');
    } catch (error) {
      alert(error.message);
    }
  };

  const getStatusBadge = (status) => {
    const badges = {
      en_attente: 'bg-yellow-100 text-yellow-800',
      confirmee: 'bg-blue-100 text-blue-800',
      expediee: 'bg-purple-100 text-purple-800',
      livree: 'bg-green-100 text-green-800',
      annulee: 'bg-red-100 text-red-800'
    };

    const labels = {
      en_attente: 'En attente',
      confirmee: 'Confirmée',
      expediee: 'Expédiée',
      livree: 'Livrée',
      annulee: 'Annulée'
    };

    return (
      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${badges[status]}`}>
        {labels[status]}
      </span>
    );
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement des commandes...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6">
      
   
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Gestion des Commandes
        </h1>
        <p className="text-gray-600">
          {orders.length} commande(s) au total
        </p>
      </div>

      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <div className="flex items-center gap-3 mb-2">
          <Filter size={20} className="text-gray-600" />
          <span className="font-semibold text-gray-700">Filtrer par statut :</span>
        </div>
        
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setStatusFilter('all')}
            className={`px-4 py-2 rounded-lg transition ${
              statusFilter === 'all'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Toutes ({orders.length})
          </button>
          <button
            onClick={() => setStatusFilter('en_attente')}
            className={`px-4 py-2 rounded-lg transition ${
              statusFilter === 'en_attente'
                ? 'bg-yellow-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            En attente ({orders.filter(o => o.status === 'en_attente').length})
          </button>
          <button
            onClick={() => setStatusFilter('confirmee')}
            className={`px-4 py-2 rounded-lg transition ${
              statusFilter === 'confirmee'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Confirmées ({orders.filter(o => o.status === 'confirmee').length})
          </button>
          <button
            onClick={() => setStatusFilter('expediee')}
            className={`px-4 py-2 rounded-lg transition ${
              statusFilter === 'expediee'
                ? 'bg-purple-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Expédiées ({orders.filter(o => o.status === 'expediee').length})
          </button>
          <button
            onClick={() => setStatusFilter('livree')}
            className={`px-4 py-2 rounded-lg transition ${
              statusFilter === 'livree'
                ? 'bg-green-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Livrées ({orders.filter(o => o.status === 'livree').length})
          </button>
          <button
            onClick={() => setStatusFilter('annulee')}
            className={`px-4 py-2 rounded-lg transition ${
              statusFilter === 'annulee'
                ? 'bg-red-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Annulées ({orders.filter(o => o.status === 'annulee').length})
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  ID Commande
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Client
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Articles
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Total
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Statut
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan="7" className="px-6 py-8 text-center text-gray-500">
                    <Package size={48} className="mx-auto mb-2 text-gray-300" />
                    Aucune commande trouvée
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => (
                  <tr key={order._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-900 font-mono">
                      {order._id.slice(-8)}
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <div>
                        <p className="font-medium text-gray-900">
                          {order.user?.name || 'N/A'}
                        </p>
                        <p className="text-gray-500 text-xs">
                          {order.user?.email || 'N/A'}
                        </p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {order.orderItems.length} article(s)
                    </td>
                    <td className="px-6 py-4 text-sm font-semibold text-gray-900">
                      ${order.totalPrice.toFixed(2)}
                    </td>
                    <td className="px-6 py-4">
                      
                      <select
                        value={order.status}
                        onChange={(e) => handleStatusChange(order._id, e.target.value)}
                        className="text-sm border rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="en_attente">En attente</option>
                        <option value="confirmee">Confirmée</option>
                        <option value="expediee">Expédiée</option>
                        <option value="livree">Livrée</option>
                        <option value="annulee">Annulée</option>
                      </select>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {new Date(order.createdAt).toLocaleDateString('fr-FR')}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setSelectedOrder(order)}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded transition"
                          title="Voir détails"
                        >
                          <Eye size={18} />
                        </button>
                        <button
                          onClick={() => handleDelete(order._id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded transition"
                          title="Supprimer"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      
      {selectedOrder && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">
                    Commande #{selectedOrder._id.slice(-8)}
                  </h2>
                  <p className="text-gray-600">
                    {new Date(selectedOrder.createdAt).toLocaleString('fr-FR')}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedOrder(null)}
                  className="text-gray-400 hover:text-gray-600 text-2xl"
                >
                  ×
                </button>
              </div>

             
              <div className="mb-6">
                <h3 className="font-semibold text-gray-800 mb-2">Client</h3>
                <div className="bg-gray-50 p-4 rounded">
                  <p><strong>Nom :</strong> {selectedOrder.user?.name}</p>
                  <p><strong>Email :</strong> {selectedOrder.user?.email}</p>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="font-semibold text-gray-800 mb-2">Adresse de livraison</h3>
                <div className="bg-gray-50 p-4 rounded">
                  <p><strong>Nom :</strong> {selectedOrder.shippingAddress.fullName}</p>
                  <p><strong>Adresse :</strong> {selectedOrder.shippingAddress.address}</p>
                  <p><strong>Ville :</strong> {selectedOrder.shippingAddress.city}</p>
                  <p><strong>Téléphone :</strong> {selectedOrder.shippingAddress.phone}</p>
                </div>
              </div>

             
              <div className="mb-6">
                <h3 className="font-semibold text-gray-800 mb-2">Articles commandés</h3>
                <div className="border rounded overflow-hidden">
                  {selectedOrder.orderItems.map((item, index) => (
                    <div key={index} className="flex items-center gap-4 p-4 border-b last:border-b-0 bg-gray-50">
                      <img
                        src={item.product?.image || 'https://via.placeholder.com/80'}
                        alt={item.product?.name || 'Produit'}
                        className="w-16 h-16 object-cover rounded"
                      />
                      <div className="flex-1">
                        <p className="font-medium">{item.product?.name || 'N/A'}</p>
                        <p className="text-sm text-gray-600">Quantité : {item.quantity}</p>
                      </div>
                      <p className="font-semibold">${item.price.toFixed(2)}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t pt-4">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-lg font-semibold">Total</span>
                  <span className="text-2xl font-bold text-blue-600">
                    ${selectedOrder.totalPrice.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold">Statut</span>
                  {getStatusBadge(selectedOrder.status)}
                </div>
                <div className="flex justify-between items-center mt-2">
                  <span className="text-lg font-semibold">Payé</span>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    selectedOrder.isPaid 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {selectedOrder.isPaid ? 'Oui' : 'Non'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageOrders;