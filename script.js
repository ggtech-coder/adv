document.addEventListener('DOMContentLoaded', () => {
  const cfg = SITE_CONFIG.empresa;
  const waLink = `https://wa.me/${cfg.whatsapp}?text=${encodeURIComponent('Olá! Gostaria de falar sobre meu caso com a ' + cfg.nome + '.')}`;

  ['waHeaderBtn', 'waHeroBtn', 'waFloat'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.href = waLink;
  });
  const waContactLink = document.getElementById('waContactLink');
  if (waContactLink) waContactLink.href = waLink;
  document.getElementById('waContactText').textContent = cfg.whatsappDisplay;

  document.getElementById('telLink').href = 'tel:' + cfg.telefone.replace(/\D/g, '');
  document.getElementById('telText').textContent = cfg.telefone;
  document.getElementById('emailLink').href = 'mailto:' + cfg.email;
  document.getElementById('emailText').textContent = cfg.email;
  document.getElementById('addressText').textContent = `${cfg.endereco}, ${cfg.cidade} - ${cfg.estado}`;
  document.getElementById('hoursText').textContent = cfg.horario;
  document.getElementById('oabStat').textContent = cfg.oab;

  document.getElementById('footerPhone').textContent = cfg.telefone;
  document.getElementById('footerEmail').textContent = cfg.email;
  document.getElementById('footerAddress').textContent = `${cfg.cidade} - ${cfg.estado}`;
  document.getElementById('footerOab').textContent = cfg.oab;
  document.getElementById('year').textContent = new Date().getFullYear();

  const socialIcons = `
    <a href="${cfg.instagram}" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/></svg></a>
    <a href="${cfg.linkedin}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/><path d="M10 9v12M10 13a4 4 0 0 1 8 0v8"/></svg></a>
  `;
  document.getElementById('socialLinks').innerHTML = socialIcons;
  document.getElementById('footerSocial').innerHTML = socialIcons;

  const icons = {
    scaleBank: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3v18M5 8h14M5 8l-3 5a4 4 0 0 0 8 0l-3-5M19 8l-3 5a4 4 0 0 0 8 0l-3-5"/></svg>',
    briefcase: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16M2 13h20"/></svg>',
    unlock: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/></svg>',
    shield: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6z"/></svg>'
  };
  const grid = document.getElementById('servicesGrid');
  grid.innerHTML = SITE_CONFIG.servicos.map(s => `
    <div class="service-card">
      <div class="service-card__icon">${icons[s.icone] || icons.shield}</div>
      <h3>${s.nome}</h3>
      <p>${s.descricao}</p>
    </div>
  `).join('');

  const faqs = [
    { q: 'Como funciona a análise inicial do meu caso?', a: 'A primeira conversa é gratuita: você nos conta sobre a dívida, bloqueio ou questão trabalhista e avaliamos a viabilidade e a melhor estratégia antes de qualquer contratação.' },
    { q: 'É possível reduzir os juros de uma dívida bancária?', a: 'Em muitos casos sim. Avaliamos o contrato em busca de cláusulas abusivas e conduzimos negociações ou ações revisionais quando cabível.' },
    { q: 'Minha conta foi bloqueada judicialmente, o que fazer?', a: 'Entre em contato o quanto antes. Analisamos o processo de origem e ingressamos com os pedidos cabíveis para liberação total ou parcial dos valores.' },
    { q: 'Quanto tempo leva para desbloquear um bem?', a: 'Varia conforme o tribunal e a complexidade do caso, mas atuamos com agilidade para reduzir o tempo de resposta ao máximo possível.' },
    { q: 'Vocês atendem tanto empregado quanto empregador em ações trabalhistas?', a: 'Sim, atuamos na defesa de ambas as partes, sempre com estratégia adequada a cada situação.' },
    { q: 'Posso negociar dívidas tributárias com o governo?', a: 'Sim, existem programas de parcelamento e renegociação. Avaliamos qual se aplica ao seu caso e conduzimos todo o processo.' },
    { q: 'Quais documentos preciso ter em mãos para a consulta?', a: 'Contratos, notificações, extratos ou decisões judiciais relacionadas ao seu caso já ajudam bastante, mas não é obrigatório ter tudo na primeira conversa.' },
    { q: 'O escritório atua em todo o Brasil ou só na região?', a: `Nosso atendimento presencial é em ${cfg.cidade} - ${cfg.estado}, mas atuamos digitalmente em processos de todo o Brasil.` },
    { q: 'Como são cobrados os honorários?', a: 'Depende da natureza do caso: pode ser valor fixo, por êxito ou uma combinação dos dois. Isso é sempre alinhado com transparência antes de iniciar o processo.' },
    { q: 'Como faço para agendar minha consulta?', a: 'Basta clicar no botão de WhatsApp em qualquer parte do site e nos contar brevemente sobre o seu caso.' }
  ];
  document.getElementById('faqList').innerHTML = faqs.map(f => `
    <details class="faq-item">
      <summary>${f.q}</summary>
      <p>${f.a}</p>
    </details>
  `).join('');
  document.getElementById('faq-schema').textContent = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(f => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": { "@type": "Answer", "text": f.a }
    }))
  });

  const navToggle = document.getElementById('navToggle');
  const nav = document.getElementById('nav');
  navToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', isOpen);
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('is-open')));

  const form = document.getElementById('contactForm');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('fname').value;
    const phone = document.getElementById('fphone').value;
    const msg = document.getElementById('fmsg').value;
    const text = `Olá! Meu nome é ${name} (${phone}).\n${msg}`;
    window.open(`https://wa.me/${cfg.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  });
});
