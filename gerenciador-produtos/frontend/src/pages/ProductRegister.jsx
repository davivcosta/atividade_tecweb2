import React, { useState } from 'react';
import { useProducts } from '../contexts/ProductsContext';

const initialFormState = {
  name: '',
  category: '',
  price: '',
  quantity: '',
  description: ''
};

export default function ProductRegister() {
  const { createProduct } = useProducts();
  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState([]);
  const [successMessage, setSuccessMessage] = useState('');

  const validate = () => {
    const validationErrors = [];

    if (!formData.name.trim()) {
      validationErrors.push('Nome é obrigatório');
    } else if (formData.name.trim().length < 3) {
      validationErrors.push('Nome deve ter no mínimo 3 caracteres');
    }

    if (!formData.category.trim()) {
      validationErrors.push('Categoria é obrigatória');
    }

    if (formData.price === '') {
      validationErrors.push('Preço é obrigatório');
    } else if (Number(formData.price) <= 0) {
      validationErrors.push('Preço deve ser maior que 0');
    }

    if (formData.quantity === '') {
      validationErrors.push('Quantidade é obrigatória');
    } else if (Number(formData.quantity) < 0) {
      validationErrors.push('Quantidade deve ser maior ou igual a 0');
    }

    if (!formData.description.trim()) {
      validationErrors.push('Descrição é obrigatória');
    } else if (formData.description.trim().length < 10) {
      validationErrors.push('Descrição deve ter no mínimo 10 caracteres');
    }

    return validationErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors([]);
    setSuccessMessage('');

    const validationErrors = validate();

    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      await createProduct({
        name: formData.name.trim(),
        category: formData.category.trim(),
        price: Number(formData.price),
        quantity: Number(formData.quantity),
        description: formData.description.trim()
      });

      setFormData(initialFormState);
      setSuccessMessage('Produto cadastrado com sucesso!');
    } catch (error) {
      setErrors([error.response?.data?.error || error.message || 'Erro ao cadastrar produto']);
    }
  };

  return (
    <div>
      <h1>Cadastrar Produto</h1>

      {errors.length > 0 && (
        <div className="form-errors">
          <ul>
            {errors.map((error, index) => (
              <li key={index}>{error}</li>
            ))}
          </ul>
        </div>
      )}

      {successMessage && <p className="form-success">{successMessage}</p>}

      <form onSubmit={handleSubmit} noValidate>
        <div>
          <label htmlFor="name">Nome:</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />
        </div>

        <div>
          <label htmlFor="category">Categoria:</label>
          <input
            type="text"
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
          />
        </div>

        <div>
          <label htmlFor="price">Preço:</label>
          <input
            type="number"
            id="price"
            name="price"
            value={formData.price}
            onChange={handleChange}
            step="0.01"
          />
        </div>

        <div>
          <label htmlFor="quantity">Quantidade:</label>
          <input
            type="number"
            id="quantity"
            name="quantity"
            value={formData.quantity}
            onChange={handleChange}
          />
        </div>

        <div>
          <label htmlFor="description">Descrição:</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
          />
        </div>

        <button type="submit">Cadastrar</button>
      </form>
    </div>
  );
}
