import API from './api';

const productService = {
  // Routes publiques
  getAllProducts: async () => {
    const response = await API.get('/products');
    return response.data;
  },

  getProductById: async (id) => {
    const response = await API.get(`/products/${id}`);
    return response.data;
  },

  // Routes admin → /products/admin et /products/admin/:id
  createProduct: async (productData) => {
    const response = await API.post('/products/admin', productData);
    return response.data;
  },

  updateProduct: async (id, productData) => {
    const response = await API.put(`/products/admin/${id}`, productData);
    return response.data;
  },

  deleteProduct: async (id) => {
    const response = await API.delete(`/products/admin/${id}`);
    return response.data;
  },
};

export default productService;