import React, { useEffect, useMemo, useState } from 'react';
import { useProducts } from '../contexts/ProductsContext';

export default function ProductList() {
  const { products, loading, error, fetchProducts, deleteProduct } = useProducts();
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const filteredProducts = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    if (!normalizedSearch) {
      return products;
    }

    return products.filter((product) => {
      const name = product.name?.toLowerCase() || '';
      const category = product.category?.toLowerCase() || '';
      return name.includes(normalizedSearch) || category.includes(normalizedSearch);
    });
  }, [products, search]);

  const handleDelete = async (id) => {
    if (!window.confirm('Confirma a exclusão deste produto?')) {
      return;
    }

    try {
      await deleteProduct(id);
    } catch (err) {
      console.error('Erro ao deletar produto:', err);
    }
  };

  return (
    <div>
      <h1>Lista de Produtos</h1>

      <div className="product-list-filter">
        <label htmlFor="search">Filtrar por nome ou categoria:</label>
        <input
          id="search"
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Digite nome ou categoria"
        />
      </div>

      {loading && <p>Carregando...</p>}
      {error && <p className="error">Erro: {error}</p>}

      {!loading && filteredProducts.length === 0 && (
        <p>Nenhum produto cadastrado.</p>
      )}

      {!loading && filteredProducts.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nome</th>
              <th>Categoria</th>
              <th>Preço</th>
              <th>Quantidade</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map((product) => (
              <tr key={product.id}>
                <td>{product.id}</td>
                <td>{product.name}</td>
                <td>{product.category}</td>
                <td>R$ {Number(product.price).toFixed(2)}</td>
                <td>{product.quantity}</td>
                <td>
                  <button type="button">Editar</button>
                  <button type="button" onClick={() => handleDelete(product.id)}>
                    Deletar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
