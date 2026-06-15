const { readData, writeData } = require('../utils/fileHandler');

/**
 * Obtém todos os produtos
 * @returns {Promise<Array>} Array de todos os produtos
 */
async function getAllProducts() {
  try {
    const products = await readData();
    return products;
  } catch (error) {
    console.error('Erro ao obter produtos:', error);
    throw error;
  }
}

/**
 * Obtém um produto pelo ID
 * @param {string|number} id - ID do produto
 * @returns {Promise<Object|null>} Produto encontrado ou null
 */
async function getProductById(id) {
  try {
    const products = await readData();
    const product = products.find(p => p.id === parseInt(id));
    return product || null;
  } catch (error) {
    console.error('Erro ao obter produto por ID:', error);
    throw error;
  }
}

/**
 * Cria um novo produto
 * @param {Object} productData - Dados do produto (name, description, price, quantity)
 * @returns {Promise<Object>} Produto criado com id e createdAt
 */
async function createProduct(productData) {
  try {
    const products = await readData();
    
    // Gerar ID único (maior ID + 1)
    const maxId = products.length > 0 ? Math.max(...products.map(p => p.id)) : 0;
    const newId = maxId + 1;
    
    // Criar novo produto com ID e timestamp
    const newProduct = {
      id: newId,
      ...productData,
      createdAt: new Date().toISOString()
    };
    
    // Adicionar ao array e salvar
    products.push(newProduct);
    await writeData(products);
    
    console.log('Produto criado com sucesso:', newProduct);
    return newProduct;
  } catch (error) {
    console.error('Erro ao criar produto:', error);
    throw error;
  }
}

/**
 * Deleta um produto pelo ID
 * @param {string|number} id - ID do produto a deletar
 * @returns {Promise<boolean>} true se deletado, false se não encontrado
 */
async function deleteProduct(id) {
  try {
    const products = await readData();
    const initialLength = products.length;
    
    // Filtrar removendo o produto com o ID
    const updatedProducts = products.filter(p => p.id !== parseInt(id));
    
    // Verificar se algo foi removido
    if (updatedProducts.length === initialLength) {
      console.log('Produto não encontrado');
      return false;
    }
    
    // Salvar dados atualizados
    await writeData(updatedProducts);
    console.log('Produto deletado com sucesso');
    return true;
  } catch (error) {
    console.error('Erro ao deletar produto:', error);
    throw error;
  }
}

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  deleteProduct
};
