import React, { createContext, useContext, useState, useCallback } from 'react';
import {
  getProducts,
  createProduct as createProductApi,
  deleteProduct as deleteProductApi
} from '../services/productService';

const ProductsContext = createContext({
  products: [],
  loading: false,
  error: null,
  fetchProducts: async () => {},
  createProduct: async () => {},
  deleteProduct: async () => {}
});

export function ProductsProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await getProducts();
      setProducts(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.response?.data?.error || err.message || 'Erro ao buscar produtos');
    } finally {
      setLoading(false);
    }
  }, []);

  const createProduct = useCallback(async (productData) => {
    setLoading(true);
    setError(null);

    try {
      const createdProduct = await createProductApi(productData);
      setProducts((prevProducts) => [...prevProducts, createdProduct]);
      return createdProduct;
    } catch (err) {
      setError(err.response?.data?.error || err.message || 'Erro ao criar produto');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteProduct = useCallback(async (id) => {
    setLoading(true);
    setError(null);

    try {
      await deleteProductApi(id);
      setProducts((prevProducts) => prevProducts.filter((product) => product.id !== id));
    } catch (err) {
      setError(err.response?.data?.error || err.message || 'Erro ao deletar produto');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <ProductsContext.Provider
      value={{
        products,
        loading,
        error,
        fetchProducts,
        createProduct,
        deleteProduct
      }}
    >
      {children}
    </ProductsContext.Provider>
  );
}

export function useProducts() {
  return useContext(ProductsContext);
}
