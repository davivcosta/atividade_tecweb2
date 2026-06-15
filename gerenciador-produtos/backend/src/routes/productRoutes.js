const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

/**
 * GET /products
 * Obtém todos os produtos
 */
router.get('/', productController.getProducts);

/**
 * GET /products/:id
 * Obtém um produto específico por ID
 */
router.get('/:id', productController.getProduct);

/**
 * POST /products
 * Cria um novo produto
 */
router.post('/', productController.createProduct);

/**
 * DELETE /products/:id
 * Deleta um produto por ID
 */
router.delete('/:id', productController.deleteProduct);

module.exports = router;
