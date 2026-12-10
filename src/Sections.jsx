import React from 'react';
import {
  ArrowDownRight, ArrowLeft, ArrowRight, CalendarDays, Clock3,
  CreditCard, Scissors, ShieldCheck, UserRound
} from 'lucide-react';

export const areas = {
  inicio: 'Início',
  agendamentos: 'Agendamentos',
  'black-club': 'BLACK CLUB',
  'minha-conta': 'Minha conta'
};

export function currentArea() {
  const area = new URLSearchParams(window.location.search).get('area');
  return Object.hasOwn(areas, area) ? area : 'inicio';
}

export function AreaLink({ area, onNavigate, children, ...props }) {
  const href = window.location.pathname + (area === 'inicio' ? '' : `?area=${area}`);

  function follow(event) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(area, href);
  }

  return <a href={href} onClick={follow} {...props}>{children}</a>;
}

export function Home({ onNavigate }) {
  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow"><span /> BLACK BARBEARIA + BLACK CLUB</p>
          <h1>Seu estilo.<br /> <em>Sua barbearia.</em></h1>
          <p>Um espaço para cuidar do visual e conhecer o clube da sua barbearia.</p>
        </div>
        <div className="hero-mark" aria-hidden="true">
          <div className="seal"><Scissors size={52} strokeWidth={1} /></div>
          <p>BLACK <span>✦</span> BARBEARIA</p>
        </div>
      </section>

      <section className="quick-links" aria-label="Explore a Black Barbearia">
        <AreaLink area="agendamentos" onNavigate={onNavigate} className="feature-link">
          <span className="feature-icon"><CalendarDays size={23} aria-hidden="true" /></span>
          <span className="feature-copy">
            <strong>Agendamentos</strong>
            <span>Serviços, preços e horários</span>
          </span>
          <ArrowDownRight className="feature-arrow" size={24} aria-hidden="true" />
        </AreaLink>
        <AreaLink area="black-club" onNavigate={onNavigate} className="feature-link feature-club">
          <span className="feature-icon"><CreditCard size={23} aria-hidden="true" /></span>
          <span className="feature-copy">
            <strong>BLACK CLUB</strong>
            <span>Planos, benefícios e créditos</span>
          </span>
          <ArrowDownRight className="feature-arrow" size={24} aria-hidden="true" />
        </AreaLink>
      </section>
    </>
  );
}

export function SectionHeading({ onNavigate, label, title, description }) {
  return (
    <div className="section-heading">
      <AreaLink area="inicio" onNavigate={onNavigate} className="back-link">
        <ArrowLeft size={16} aria-hidden="true" /> Voltar ao início
      </AreaLink>
      <p className="eyebrow"><span /> {label}</p>
      <h1>{title}</h1>
      <p>{description}</p>
    </div>
  );
}

function StatusCard({ icon: Icon, title, children }) {
  return (
    <section className="card status-card">
      <span className="feature-icon"><Icon size={21} aria-hidden="true" /></span>
      <h2>{title}</h2>
      <p>{children}</p>
    </section>
  );
}

export function Booking({ onNavigate }) {
  return (
    <>
      <SectionHeading onNavigate={onNavigate} label="BLACK BARBEARIA" title="Agendamentos"
        description="A reserva online ainda não está disponível. Nenhum horário pode ser confirmado nesta tela." />
      <div className="status-grid">
        <StatusCard icon={Scissors} title="Serviços e preços">A consulta ao catálogo ainda não está disponível.</StatusCard>
        <StatusCard icon={UserRound} title="Barbeiros">A lista de profissionais ainda não está disponível.</StatusCard>
        <StatusCard icon={Clock3} title="Datas e horários">A disponibilidade de horários ainda não pode ser consultada.</StatusCard>
      </div>
    </>
  );
}

export function Club({ onNavigate }) {
  return (
    <>
      <SectionHeading onNavigate={onNavigate} label="CLUBE DE ASSINATURA" title="BLACK CLUB"
        description="O clube de assinatura da Black Barbearia." />
      <div className="status-grid two-columns">
        <StatusCard icon={CreditCard} title="Planos e benefícios">
          Os planos, preços e benefícios ainda não estão disponíveis para consulta online.
        </StatusCard>
        <StatusCard icon={ShieldCheck} title="Créditos mensais">
          A consulta ao saldo ainda não está disponível. Na renovação mensal, os créditos não utilizados não passam para o ciclo seguinte.
        </StatusCard>
      </div>
      <AreaLink area="minha-conta" onNavigate={onNavigate} className="back-link account-link">
        Minha conta <ArrowRight size={16} aria-hidden="true" />
      </AreaLink>
    </>
  );
}

export function CustomerStatus() {
  return (
    <div className="status-grid two-columns">
      <StatusCard icon={CalendarDays} title="Meus agendamentos">
        Seu histórico de agendamentos ainda não está disponível para consulta online.
      </StatusCard>
      <StatusCard icon={CreditCard} title="Meus créditos">
        O saldo do BLACK CLUB ainda não está disponível para consulta online.
      </StatusCard>
    </div>
  );
}
