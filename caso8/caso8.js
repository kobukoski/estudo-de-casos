const pecas = [
    { nome:'Arduino', emoji:'🔌', qtd:3 },
    { nome:'Motor', emoji:'⚙️', qtd:5 },
    { nome:'Sensor', emoji:'📡', qtd:4 },
    { nome:'Jumper', emoji:'🔗', qtd:10 },
    { nome:'Filamento', emoji:'🧵', qtd:2 },
    { nome:'Bateria', emoji:'🔋', qtd:6 }
  ];
  let pontos = 0, emprestimos = [], receita = [];
  const grid = document.getElementById('estoque');
  function renderEstoque() {
    grid.innerHTML = '';
    pecas.forEach((p, i) => {
      const card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = `<div class="emoji">${p.emoji}</div><div class="nome">${p.nome}</div>
                        <div class="qtd">${p.qtd} un.</div>`;
      card.onclick = () => {
        if (p.qtd <= 0) return alert('Peça esgotada!');
        receita.push(p);
        atualizarSlots();
      };
      grid.appendChild(card);
    });
  }
  function atualizarSlots() {
    const slots = document.getElementById('slots');
    if (!receita.length) { slots.innerHTML = '<span>Vazio</span>'; return; }
    slots.innerHTML = receita.map(p => `<span title="${p.nome}">${p.emoji}</span>`).join('');
  }
  document.getElementById('btnCraft').onclick = () => {
    if (receita.length < 2) return alert('Selecione pelo menos 2 peças!');
    receita.forEach(p => { p.qtd--; emprestimos.push(p); });
    pontos += receita.length * 10;
    document.getElementById('pontos').textContent = pontos;
    document.getElementById('listaEmprestimos').innerHTML = emprestimos.map(e =>
      `<div class="emprestimo"><span>${e.emoji} ${e.nome}</span><span>Emprestado</span></div>`).join('');
    receita = [];
    atualizarSlots();
    renderEstoque();
    alert('🔧 Projeto criado! +' + (emprestimos.length * 10) + ' pontos');
  };
  const rank = [
    { nome:'Ana Maker', pts: 120 },
    { nome:'Bruno Bot', pts: 95 },
    { nome:'Carla Circuito', pts: 80 },
    { nome:'Diego 3D', pts: 60 }
  ];
  document.getElementById('listaRank').innerHTML = rank.map((r, i) =>
    `<div class="rank"><span class="pos">${i + 1}º</span><span class="nome">${r.nome}</span>
     <span class="pts">${r.pts} pts</span></div>`).join('');
  document.getElementById('btnStart').onclick = () => document.getElementById('splash').classList.add('hide');
  document.querySelectorAll('nav button').forEach(btn => {
    btn.onclick = () => {
      document.querySelectorAll('nav button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
      document.getElementById('t-' + btn.dataset.t).classList.add('active');
    };
  });
  renderEstoque(); atualizarSlots();