import API from './api';

const orderService = {
  // Routes USER
  createOrder: async (orderData) => {
    const response = await API.post('/orders', orderData);
    return response.data;
  },

  getMyOrders: async () => {
    const response = await API.get('/orders/myorders');
    return response.data;
  },

  getOrderById: async (id) => {
    const response = await API.get(`/orders/${id}`);
    return response.data;
  },

  // cancelOrder → DELETE /orders/:id (pas PUT !)
  cancelOrder: async (id) => {
    const response = await API.delete(`/orders/${id}`);
    return response.data;
  },

  // Routes ADMIN → /orders/admin et /orders/admin/:id
  getAllOrders: async () => {
    const response = await API.get('/orders/admin');
    return response.data;
  },

  updateOrderStatus: async (id, status) => {
    const response = await API.put(`/orders/admin/${id}`, { status });
    return response.data;
  },

  deleteOrder: async (id) => {
    const response = await API.delete(`/orders/admin/${id}`);
    return response.data;
  },
};

export default orderService;