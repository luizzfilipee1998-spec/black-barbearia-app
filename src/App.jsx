
import React, { useState } from 'react';
import { supabase } from './supabase';

export default function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [user, setUser] = useState(null);
  const [recovery, setRecovery] = useState(false);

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

    setMessage(
      error ? error.message : 'Cadastro realizado! Verifique seu e-mail.'
    );
  }

  async function recuperarSenha(e) {
    e.preventDefault();

    if (!email) {
      setMessage('Digite seu e-mail primeiro.');
      return;
    }

    setMessage('Enviando link de recuperação...');

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: window.location.origin
    });

    setMessage(
      error
        ? error.message
        : 'Se o e-mail estiver cadastrado, você receberá um link para criar uma nova senha.'
    );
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
            <h3>{recovery ? 'Recuperar senha' : 'Entrar ou cadastrar'}</h3>

            <form onSubmit={recovery ? recuperarSenha : login}>
              <input
                type="email"
                placeholder="Seu e-mail"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />

              {!recovery && (
                <input
                  type="password"
                  placeholder="Sua senha"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                />
              )}

              <button type="submit">
                {recovery ? 'Enviar link de recuperação' : 'Entrar'}
              </button>

              {!recovery && (
                <button type="button" onClick={cadastro}>
                  Criar conta
                </button>
              )}
            </form>

            <p>
              <button
                type="button"
                onClick={() => {
                  setRecovery(!recovery);
                  setMessage('');
                }}
              >
                {recovery ? 'Voltar ao login' : 'Esqueci minha senha'}
              </button>
            </p>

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
