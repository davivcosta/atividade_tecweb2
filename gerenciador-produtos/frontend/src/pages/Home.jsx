import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Home.css';

export default function Home() {
  return (
    <main className="home">
      <section className="home-hero">
        <h1>Gerencie seu catálogo de produtos com eficiência</h1>
        <p>
          Controle estoque, cadastre produtos, acompanhe desempenho e mantenha sua loja
          organizada com um painel simples, rápido e moderno.
        </p>
        <Link to="/cadastro">Cadastrar Produto</Link>
      </section>

      <section className="home-cards">
        <article className="home-card">
          <h3>Cadastro rápido</h3>
          <p>Adicione novos produtos com facilidade e mantenha seus dados sempre atualizados.</p>
        </article>

        <article className="home-card">
          <h3>Listagem inteligente</h3>
          <p>Filtre produtos por nome ou categoria e visualize rapidamente o estoque.</p>
        </article>

        <article className="home-card">
          <h3>Dados organizados</h3>
          <p>Visualize preço, quantidade e data de criação em um layout claro e moderno.</p>
        </article>
      </section>
    </main>
  );
}
