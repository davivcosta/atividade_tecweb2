import React from 'react';

export default function ProductCard({ product, onDelete }) {
  if (!product) {
    return null;
  }

  const {
    id,
    name,
    category,
    price,
    quantity,
    description,
    createdAt
  } = product;

  return (
    <div className="product-card">
      <div className="product-card-header">
        <h2>{name}</h2>
        <button type="button" onClick={() => onDelete(id)}>
          Excluir
        </button>
      </div>

      <div className="product-card-body">
        <p><strong>Categoria:</strong> {category}</p>
        <p><strong>Preço:</strong> R$ {Number(price).toFixed(2)}</p>
        <p><strong>Quantidade:</strong> {quantity}</p>
        <p><strong>Descrição:</strong> {description}</p>
        <p><strong>Data:</strong> {createdAt ? new Date(createdAt).toLocaleString() : 'Não disponível'}</p>
      </div>
    </div>
  );
}
