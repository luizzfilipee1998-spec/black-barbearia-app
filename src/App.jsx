
import React from 'react';

export default function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>BLACK BARBEARIA</h1>
        <p>BLACK CLUB</p>
      </header>

      <main className="container">
        <h2>Bem-vindo ao BLACK CLUB</h2>
        <p>Seu estilo. Sua barbearia. Seu clube.</p>

        <section className="card">
          <h3>Agendamentos</h3>
          <p>Agende seu corte ou sua barba.</p>
          <button>Agendar horário</button>
        </section>

        <section className="card">
          <h3>BLACK CLUB</h3>
          <p>Conheça nossos planos de assinatura.</p>
          <button>Ver planos</button>
        </section>

        <section className="card">
          <h3>Minha conta</h3>
          <p>Acesse seus agendamentos e benefícios.</p>
          <button>Entrar</button>
        </section>
      </main>
    </div>
  );
}
