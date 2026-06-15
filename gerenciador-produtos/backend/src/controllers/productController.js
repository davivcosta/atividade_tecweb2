const productService = require('../services/productService');

/**
 * Valida os dados do produto
 * @param {Object} data - Dados a validar
 * @returns {Object} { isValid: boolean, errors: Array }
 */
function validateProduct(data) {
  const errors = [];

  // Validar name
  if (!data.name) {
    errors.push('Nome é obrigatório');
  } else if (data.name.length < 3) {
    errors.push('Nome deve ter no mínimo 3 caracteres');
  }

  // Validar category
  if (!data.category) {
    errors.push('Categoria é obrigatória');
  }

  // Validar price
  if (data.price === undefined || data.price === null || data.price === '') {
    errors.push('Preço é obrigatório');
  } else if (isNaN(data.price) || parseFloat(data.price) <= 0) {
    errors.push('Preço deve ser maior que 0');
  }

  // Validar quantity
  if (data.quantity === undefined || data.quantity === null || data.quantity === '') {
    errors.push('Quantidade é obrigatória');
  } else if (isNaN(data.quantity) || parseInt(data.quantity) < 0) {
    errors.push('Quantidade deve ser maior ou igual a 0');
  }

  // Validar description
  if (!data.description) {
    errors.push('Descrição é obrigatória');
  } else if (data.description.length < 10) {
    errors.push('Descrição deve ter no mínimo 10 caracteres');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
}

/**
 * GET /api/products - Obtém todos os produtos
 */
async function getProducts(req, res) {
  try {
    const products = await productService.getAllProducts();
    res.status(200).json({
      success: true,
      data: products,
      count: products.length
    });
  } catch (error) {
    console.error('Erro ao obter produtos:', error);
    res.status(500).json({
      success: false,
      error: 'Erro ao obter produtos'
    });
  }
}

/**
 * GET /api/products/:id - Obtém um produto específico
 */
async function getProduct(req, res) {
  try {
    const { id } = req.params;

    if (!id || isNaN(id)) {
      return res.status(400).json({
        success: false,
        error: 'ID inválido'
      });
    }

    const product = await productService.getProductById(id);

    if (!product) {
      return res.status(404).json({
        success: false,
        error: 'Produto não encontrado'
      });
    }

    res.status(200).json({
      success: true,
      data: product
    });
  } catch (error) {
    console.error('Erro ao obter produto:', error);
    res.status(500).json({
      success: false,
      error: 'Erro ao obter produto'
    });
  }
}

/**
 * POST /api/products - Cria um novo produto
 */
async function createProduct(req, res) {
  try {
    const { name, category, price, quantity, description } = req.body;

    // Validar dados
    const validation = validateProduct({
      name,
      category,
      price,
      quantity,
      description
    });

    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        errors: validation.errors
      });
    }

    // Criar produto
    const newProduct = await productService.createProduct({
      name,
      category,
      price: parseFloat(price),
      quantity: parseInt(quantity),
      description
    });

    res.status(201).json({
      success: true,
      message: 'Produto criado com sucesso',
      data: newProduct
    });
  } catch (error) {
    console.error('Erro ao criar produto:', error);
    res.status(500).json({
      success: false,
      error: 'Erro ao criar produto'
    });
  }
}

/**
 * DELETE /api/products/:id - Deleta um produto
 */
async function deleteProduct(req, res) {
  try {
    const { id } = req.params;

    if (!id || isNaN(id)) {
      return res.status(400).json({
        success: false,
        error: 'ID inválido'
      });
    }

    const deleted = await productService.deleteProduct(id);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        error: 'Produto não encontrado'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Produto deletado com sucesso'
    });
  } catch (error) {
    console.error('Erro ao deletar produto:', error);
    res.status(500).json({
      success: false,
      error: 'Erro ao deletar produto'
    });
  }
}

module.exports = {
  getProducts,
  getProduct,
  createProduct,
  deleteProduct
};
