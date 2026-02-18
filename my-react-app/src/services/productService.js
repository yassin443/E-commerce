import API from './api';

const productService = {
  /**
   * Récupère tous les produits
   */
  getAllProducts: async () => {
    const response = await API.get('/api/products');
    return response.data;
  },

  /**
   * Récupère un produit par son ID
   */
  getProductById: async (id) => {
    const response = await API.get(`/api/products/${id}`);
    return response.data;
  },

  /**
   * Crée un nouveau produit (admin uniquement)
   * Le token JWT est injecté automatiquement par l'intercepteur dans api.js
   */
  createProduct: async (productData) => {
    const response = await API.post('/api/products', productData);
    return response.data;
  },

  /**
   * Met à jour un produit existant (admin uniquement)
   */
  updateProduct: async (id, productData) => {
    const response = await API.put(`/api/products/${id}`, productData);
    return response.data;
  },

  /**
   * Supprime un produit (admin uniquement)
   */
  deleteProduct: async (id) => {
    const response = await API.delete(`/api/products/${id}`);
    return response.data;
  },
};

export default productService;