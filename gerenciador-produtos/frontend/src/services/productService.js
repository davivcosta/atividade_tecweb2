import api from './api';

/**
 * Obtém todos os produtos
 * @returns {Promise<Array>} Array de produtos
 */
export async function getProducts() {
  try {
    const response = await api.get('/products');
    return response.data.data;
  } catch (error) {
    console.error('Erro ao obter produtos:', error);
    throw error;
  }
}

/**
 * Obtém um produto específico por ID
 * @param {number} id - ID do produto
 * @returns {Promise<Object>} Produto encontrado
 */
export async function getProductById(id) {
  try {
    const response = await api.get(`/products/${id}`);
    return response.data.data;
  } catch (error) {
    console.error('Erro ao obter produto:', error);
    throw error;
  }
}

/**
 * Cria um novo produto
 * @param {Object} productData - Dados do produto (name, category, price, quantity, description)
 * @returns {Promise<Object>} Produto criado
 */
export async function createProduct(productData) {
  try {
    const response = await api.post('/products', productData);
    return response.data.data;
  } catch (error) {
    console.error('Erro ao criar produto:', error);
    throw error;
  }
}

/**
 * Deleta um produto
 * @param {number} id - ID do produto a deletar
 * @returns {Promise<Object>} Resposta do servidor
 */
export async function deleteProduct(id) {
  try {
    const response = await api.delete(`/products/${id}`);
    return response.data;
  } catch (error) {
    console.error('Erro ao deletar produto:', error);
    throw error;
  }
}

export default {
  getProducts,
  getProductById,
  createProduct,
  deleteProduct
};
