
import React, { useState, useEffect } from 'react';
import { supabase } from './supabase';

export default function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [user, setUser] = useState(null);
  const [mode, setMode] = useState('login');

  useEffect(() => {
    const hash = window.location.hash;

    if (hash.includes('type=recovery')) {
      setMode('update');
    }

    const { data } = supabase.auth.onAuthStateChange(
      (event, session) => {
        if (event === 'PASSWORD_RECOVERY') {
          setMode('update');
          setMessage('Digite sua nova senha.');
        }

        if (event === 'SIGNED_IN' && session?.user) {
          setUser(session.user);
        }

        if (event === 'SIGNED_OUT') {
          setUser(null);
        }
      }
    );

    return () => data.subscription.unsubscribe();
  }, []);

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
        : 'Confira seu e-mail para recuperar sua senha.'
    );
  }

  async function atualizarSenha(e) {
    e.preventDefault();

    if (newPassword.length < 6) {
      setMessage('A senha precisa ter pelo menos 6 caracteres.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setMessage('As senhas não são iguais.');
      return;
    }

    setMessage('Atualizando sua senha...');

    const { error } = await supabase.auth.updateUser({
      password: newPassword
    });

    if (error) {
      setMessage(error.message);
      return;
    }

    setPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setMode('login');
    setMessage('Senha alterada com sucesso! Agora você pode entrar.');
    window.history.replaceState(null, '', window.location.pathname);
  }

  async function sair() {
    await supabase.auth.signOut();
    setUser(null);
    setMode('login');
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

        {user && mode !== 'update' ? (
          <section className="card">
            <h3>Minha conta</h3>
            <p>{user.email}</p>
            <button onClick={sair}>Sair</button>
          </section>
        ) : (
          <section className="card">
            <h3>
              {mode === 'update'
                ? 'Criar nova senha'
                : mode === 'recovery'
                ? 'Recuperar senha'
                : 'Entrar ou cadastrar'}
            </h3>

            {mode === 'update' ? (
              <form onSubmit={atualizarSenha}>
                <input
                  type="password"
                  placeholder="Nova senha"
                  value={newPassword}
                  onChange={e => setNewPassword(e.target.value)}
                  required
                />

                <input
                  type="password"
                  placeholder="Confirme a nova senha"
                  value={confirmPassword}
                  onChange={e => setConfirmPassword(e.target.value)}
                  required
                />

                <button type="submit">Salvar nova senha</button>
              </form>
            ) : (
              <form
                onSubmit={
                  mode === 'recovery' ? recuperarSenha : login
                }
              >
                <input
                  type="email"
                  placeholder="Seu e-mail"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                />

                {mode === 'login' && (
                  <input
                    type="password"
                    placeholder="Sua senha"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                  />
                )}

                <button type="submit">
                  {mode === 'recovery'
                    ? 'Enviar link de recuperação'
                    : 'Entrar'}
                </button>

                {mode === 'login' && (
                  <button type="button" onClick={cadastro}>
                    Criar conta
                  </button>
                )}
              </form>
            )}

            <p>
              {mode !== 'update' && (
                <button
                  type="button"
                  onClick={() => {
                    setMode(mode === 'recovery' ? 'login' : 'recovery');
                    setMessage('');
                  }}
                >
                  {mode === 'recovery'
                    ? 'Voltar ao login'
                    : 'Esqueci minha senha'}
                </button>
              )}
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
