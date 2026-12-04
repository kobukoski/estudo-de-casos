const lojas = [
    { nome:'Padaria Pão Quente', emoji:'🥐', dist:'0.5 km', taxa:'R$ 3' },
    { nome:'Açaí do Bairro', emoji:'🍧', dist:'1.0 km', taxa:'R$ 4' },
    { nome:'Floricultura Rosa', emoji:'🌹', dist:'1.5 km', taxa:'R$ 5' },
    { nome:'Papelaria Central', emoji:'📚', dist:'0.8 km', taxa:'R$ 3' }
  ];
  const cupons = [
    { nome:'10% off na Padaria', emoji:'🥐' },
    { nome:'Frete grátis no Açaí', emoji:'🍧' },
    { nome:'Desconto em flores', emoji:'🌹' }
  ];
  let pedalPoints = 0, entregaAtual = null;
  document.getElementById('btnStart').onclick = () => document.getElementById('splash').classList.add('hide');
  document.querySelectorAll('nav button').forEach(btn => {
    btn.onclick = () => {
      document.querySelectorAll('nav button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
      document.getElementById('t-' + btn.dataset.t).classList.add('active');
    };
  });
  const listaLojas = document.getElementById('listaLojas');
  lojas.forEach(l => {
    const div = document.createElement('div');
    div.className = 'loja';
    div.innerHTML = `<span class="emoji">${l.emoji}</span>
      <div class="info">${l.nome}<small>${l.dist} • Taxa ${l.taxa}</small></div>`;
    div.onclick = () => {
      entregaAtual = l;
      document.getElementById('entrega').innerHTML = `
        <p style="font-weight:700;color:#1E293B;">${l.emoji} ${l.nome}</p>
        <p style="font-size:12px;color:#64748B;">Distância: ${l.dist} • Taxa: ${l.taxa}</p>
        <div class="barra-entrega"><span id="barraE"></span></div>
        <p id="statusE" style="font-size:12px;color:#64748B;">Preparando entrega...</p>`;
      document.querySelectorAll('nav button').forEach(b => b.classList.remove('active'));
      document.querySelector('nav button[data-t="acompanhar"]').classList.add('active');
      document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
      document.getElementById('t-acompanhar').classList.add('active');
      simularEntrega();
    };
    listaLojas.appendChild(div);
  });
  function simularEntrega() {
    let progresso = 0;
    const barra = document.getElementById('barraE');
    const status = document.getElementById('statusE');
    clearInterval(window._entrega);
    window._entrega = setInterval(() => {
      progresso += 10;
      if (barra) barra.style.width = progresso + '%';
      if (status) status.textContent = progresso < 50 ? '🚴 Ciclista a caminho...' : '📦 Chegando perto!';
      if (progresso >= 100) {
        clearInterval(window._entrega);
        if (status) status.textContent = '✅ Entrega concluída!';
        pedalPoints += 10;
        document.getElementById('pedalPoints').textContent = pedalPoints;
      }
    }, 600);
  }
  document.getElementById('btnAceitar').onclick = () => {
    pedalPoints += 15;
    document.getElementById('pedalPoints').textContent = pedalPoints;
    document.getElementById('statusCiclista').textContent = '✅ Entrega aceita! +15 PedalPoints';
  };
  const listaCupons = document.getElementById('listaCupons');
  cupons.forEach(c => {
    const div = document.createElement('div');
    div.className = 'cupom';
    div.innerHTML = `<span class="emoji">${c.emoji}</span><span>${c.nome}</span>`;
    listaCupons.appendChild(div);
  });