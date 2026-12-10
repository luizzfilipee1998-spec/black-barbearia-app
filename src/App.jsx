
import React, { useState } from 'react';
import { supabase } from './supabase';

export default function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [user, setUser] = useState(null);

  async function login(e) {
    e.preventDefault();
    setMessage('Entrando...');

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    if (error) {
      setMessage(error.message);
      return;
    }

    setUser(data.user);
    setMessage('Login realizado com sucesso!');
  }

  async function cadastro(e) {
    e.preventDefault();
    setMessage('Criando sua conta...');

    const { error } = await supabase.auth.signUp({
      email,
      password
    });

    setMessage(error ? error.message : 'Cadastro realizado! Verifique seu e-mail.');
  }

  async function sair() {
    await supabase.auth.signOut();
    setUser(null);
    setMessage('Você saiu da sua conta.');
  }

  return (
    <div className="app">
      <header className="header">
        <h1>BLACK BARBEARIA</h1>
        <p>BLACK CLUB</p>
      </header>

      <main className="container">
        <h2>Bem-vindo ao BLACK CLUB</h2>
        <p>Seu estilo. Sua barbearia. Seu clube.</p>

        {user ? (
          <section className="card">
            <h3>Minha conta</h3>
            <p>{user.email}</p>
            <button onClick={sair}>Sair</button>
          </section>
        ) : (
          <section className="card">
            <h3>Entrar ou cadastrar</h3>
            <form>
              <input
                type="email"
                placeholder="Seu e-mail"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
              <input
                type="password"
                placeholder="Sua senha"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
              />
              <button onClick={login}>Entrar</button>
              <button type="button" onClick={cadastro}>Criar conta</button>
            </form>
            <p>{message}</p>
          </section>
        )}

        <section className="card">
          <h3>Agendamentos</h3>
          <p>Agende seu corte ou sua barba.</p>
        </section>

        <section className="card">
          <h3>BLACK CLUB</h3>
          <p>Conheça nossos planos de assinatura.</p>
        </section>
      </main>
    </div>
  );
}
