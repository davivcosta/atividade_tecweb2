import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ProductsProvider } from './contexts/ProductsContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import ProductRegister from './pages/ProductRegister';
import ProductList from './pages/ProductList';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <BrowserRouter>
      <ProductsProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/cadastro" element={<ProductRegister />} />
            <Route path="/listagem" element={<ProductList />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </ProductsProvider>
    </BrowserRouter>
  );
}
