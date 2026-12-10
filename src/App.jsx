
import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Scissors } from 'lucide-react';
import { supabase } from './supabase';
import { AreaLink, areas, Booking, Club, currentArea, CustomerStatus, Home, SectionHeading } from './Sections';

export default function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [user, setUser] = useState(null);
  const [mode, setMode] = useState(() => window.location.hash.includes('type=recovery') ? 'update' : 'login');
  const [area, setArea] = useState(currentArea);
  const mainRef = useRef(null);
  const visibleArea = mode === 'update' ? 'senha' : area;
  const previousArea = useRef(visibleArea);

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange(
      (event, session) => {
        if (event === 'PASSWORD_RECOVERY') {
          setMode('update');
          setMessage('Digite sua nova senha.');
        }

        if (event === 'INITIAL_SESSION' || event === 'SIGNED_IN') {
          setUser(session?.user ?? null);
        }

        if (event === 'SIGNED_OUT') {
          setUser(null);
        }
      }
    );

    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    const syncArea = () => setArea(currentArea());
    window.addEventListener('popstate', syncArea);
    return () => window.removeEventListener('popstate', syncArea);
  }, []);

  useEffect(() => {
    if (previousArea.current === visibleArea) return;
    previousArea.current = visibleArea;
    mainRef.current?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, [visibleArea]);

  function navigate(nextArea, href) {
    if (area === nextArea) return;
    window.history.pushState(null, '', href);
    setArea(nextArea);
  }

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
    setArea('inicio');
    setMessage('Senha alterada com sucesso! Agora você pode entrar.');
    window.history.replaceState(null, '', window.location.pathname);
  }

  async function sair() {
    await supabase.auth.signOut();
    setUser(null);
    setMode('login');
    setMessage('Você saiu da sua conta.');
  }

  const accountPanel = user && mode !== 'update' ? (
    <section className="card account-card">
      <div>
        <p className="eyebrow">SUA CONTA</p>
        <h2>{visibleArea === 'minha-conta' ? 'Perfil' : 'Minha conta'}</h2>
        <p className="account-email">{user.email}</p>
      </div>
      <div className="account-actions">
        {visibleArea === 'inicio' && (
          <AreaLink area="minha-conta" onNavigate={navigate} className="button-link">
            Acessar minha conta <ArrowRight size={16} aria-hidden="true" />
          </AreaLink>
        )}
        <button type="button" className="secondary-button" onClick={sair}>Sair</button>
      </div>
      {message && <p role="status" className="auth-status">{message}</p>}
    </section>
  ) : (
    <section className="card auth-card">
      <div className="auth-intro">
        <p className="eyebrow">SUA CONTA</p>
        {mode === 'update' ? <h1>Criar nova senha</h1> : (
          <h2>{mode === 'recovery' ? 'Recuperar senha' : 'Entrar ou cadastrar'}</h2>
        )}
        <p>{mode === 'update' ? 'Escolha uma nova senha para sua conta.' : 'Acesse sua conta na Black Barbearia.'}</p>
      </div>
      <div>
        {mode === 'update' ? (
          <form onSubmit={atualizarSenha}>
            <label htmlFor="new-password">Nova senha</label>
            <input
              id="new-password"
              type="password"
              autoComplete="new-password"
              value={newPassword}
              onChange={e => setNewPassword(e.target.value)}
              required
            />

            <label htmlFor="confirm-password">Confirme a nova senha</label>
            <input
              id="confirm-password"
              type="password"
              autoComplete="new-password"
              value={confirmPassword}
              onChange={e => setConfirmPassword(e.target.value)}
              required
            />

            <button type="submit">Salvar nova senha</button>
          </form>
        ) : (
          <form onSubmit={mode === 'recovery' ? recuperarSenha : login}>
            <label htmlFor="email">Seu e-mail</label>
            <input
              id="email"
              type="email"
              autoComplete="username"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />

            {mode === 'login' && (
              <>
                <label htmlFor="password">Sua senha</label>
                <input
                  id="password"
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                />
              </>
            )}

            <div className="account-actions">
              <button type="submit">
                {mode === 'recovery' ? 'Enviar link de recuperação' : 'Entrar'}
              </button>
              {mode === 'login' && (
                <button type="button" className="secondary-button" onClick={cadastro}>Criar conta</button>
              )}
            </div>
          </form>
        )}

        {mode !== 'update' && (
          <button
            type="button"
            className="text-button"
            onClick={() => {
              setMode(mode === 'recovery' ? 'login' : 'recovery');
              setMessage('');
            }}
          >
            {mode === 'recovery' ? 'Voltar ao login' : 'Esqueci minha senha'}
          </button>
        )}
        <p role="status" className="auth-status">{message}</p>
      </div>
    </section>
  );

  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <div className="brand"><Scissors size={21} aria-hidden="true" /> BLACK BARBEARIA</div>
          {mode !== 'update' && (
            <nav aria-label="Navegação principal">
              {Object.entries(areas).map(([page, label]) => (
                <AreaLink key={page} area={page} onNavigate={navigate} aria-current={area === page ? 'page' : undefined}>
                  {label}
                </AreaLink>
              ))}
            </nav>
          )}
        </div>
      </header>

      <main ref={mainRef} tabIndex={-1} className="container">
        {visibleArea === 'inicio' && <><Home onNavigate={navigate} />{accountPanel}</>}
        {visibleArea === 'agendamentos' && <Booking onNavigate={navigate} />}
        {visibleArea === 'black-club' && <Club onNavigate={navigate} />}
        {visibleArea === 'minha-conta' && (
          <>
            <SectionHeading onNavigate={navigate} label="ÁREA DO CLIENTE" title="Minha conta"
              description={user ? 'Acompanhe o que está disponível na sua conta.' : 'Entre para acessar sua área de cliente.'} />
            {accountPanel}
            {user && <CustomerStatus />}
          </>
        )}
        {visibleArea === 'senha' && accountPanel}
      </main>
      <footer className="footer">BLACK BARBEARIA <span aria-hidden="true">+</span> BLACK CLUB</footer>
    </div>
  );
}
