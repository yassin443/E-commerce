

const API_URL = 'http://localhost:5000'; 

export const createOrder = async (orderData, token) => {
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(orderData)
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Erreur lors de la création de la commande');
    }

    return await response.json();
  } catch (error) {
    console.error('Erreur createOrder:', error);
    throw error;
  }
};


export const getMyOrders = async (token) => {
  try {
    const response = await fetch(`${API_URL}/myorders`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    if (!response.ok) {
      throw new Error('Erreur lors de la récupération des commandes');
    }

    return await response.json();
  } catch (error) {
    console.error('Erreur getMyOrders:', error);
    throw error;
  }
};


export const getOrderById = async (orderId, token) => {
  try {
    const response = await fetch(`${API_URL}/${orderId}`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    if (!response.ok) {
      throw new Error('Commande non trouvée');
    }

    return await response.json();
  } catch (error) {
    console.error('Erreur getOrderById:', error);
    throw error;
  }
};


export const cancelOrder = async (orderId, token) => {
  try {
    const response = await fetch(`${API_URL}/${orderId}/cancel`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Impossible d\'annuler la commande');
    }

    return await response.json();
  } catch (error) {
    console.error('Erreur cancelOrder:', error);
    throw error;
  }
};


export const getAllOrders = async (token) => {
  try {
    const response = await fetch(`${API_URL}/admin/all`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    if (!response.ok) {
      throw new Error('Erreur lors de la récupération des commandes');
    }

    return await response.json();
  } catch (error) {
    console.error('Erreur getAllOrders:', error);
    throw error;
  }
};


export const updateOrderStatus = async (orderId, status, token) => {
  try {
    const response = await fetch(`${API_URL}/${orderId}/status`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ status })
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Erreur lors de la mise à jour');
    }

    return await response.json();
  } catch (error) {
    console.error('Erreur updateOrderStatus:', error);
    throw error;
  }
};


export const deleteOrder = async (orderId, token) => {
  try {
    const response = await fetch(`${API_URL}/${orderId}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    if (!response.ok) {
      throw new Error('Erreur lors de la suppression');
    }

    return await response.json();
  } catch (error) {
    console.error('Erreur deleteOrder:', error);
    throw error;
  }
};

// Export par défaut
export default {
  createOrder,
  getMyOrders,
  getOrderById,
  cancelOrder,
  getAllOrders,
  updateOrderStatus,
  deleteOrder
};