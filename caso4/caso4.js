const pets = [
    { nome:'Bolinha', emoji:'🐶', tipo:'Cachorro', pers:'Brincalhão' },
    { nome:'Mimi', emoji:'🐱', tipo:'Gato', pers:'Calma' },
    { nome:'Rex', emoji:'🐕', tipo:'Cachorro', pers:'Protetor' },
    { nome:'Luna', emoji:'🐈', tipo:'Gato', pers:'Curiosa' }
  ];
  let petAtual = null, felicidade = 100, cuidados = 0;
  const acoes = [
    { nome:'Alimentar', emoji:'🍖', efeito:15 },
    { nome:'Dar Banho', emoji:'🛁', efeito:10 },
    { nome:'Brincar', emoji:'🎾', efeito:20 },
    { nome:'Vacinar', emoji:'💉', efeito:25 }
  ];
  document.getElementById('btnStart').onclick = () => document.getElementById('splash').classList.add('hide');
  document.querySelectorAll('nav button').forEach(btn => {
    btn.onclick = () => {
      document.querySelectorAll('nav button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
      document.getElementById('t-' + btn.dataset.t).classList.add('active');
    };
  });
  const grid = document.getElementById('pets');
  pets.forEach(p => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `<div class="emoji">${p.emoji}</div><div class="nome">${p.nome}</div>
                      <div class="info">${p.tipo} · ${p.pers}</div>`;
    card.onclick = () => {
      document.querySelectorAll('#pets .card').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      petAtual = p;
      document.getElementById('petEmoji').textContent = p.emoji;
      document.getElementById('statusPet').textContent = `${p.nome} está esperando seus cuidados!`;
      document.getElementById('acoes').innerHTML = '';
      acoes.forEach(a => {
        const btn = document.createElement('button');
        btn.textContent = `${a.emoji} ${a.nome}`;
        btn.onclick = () => cuidar(a);
        document.getElementById('acoes').appendChild(btn);
      });
      document.querySelectorAll('nav button').forEach(b => b.classList.remove('active'));
      document.querySelector('nav button[data-t="cuidar"]').classList.add('active');
      document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
      document.getElementById('t-cuidar').classList.add('active');
    };
    grid.appendChild(card);
  });
  function cuidar(acao) {
    if (!petAtual) return alert('Escolha um pet primeiro!');
    felicidade = Math.min(100, felicidade + acao.efeito);
    cuidados++;
    document.getElementById('felicidade').textContent = felicidade;
    document.getElementById('barraFelicidade').style.width = felicidade + '%';
    document.getElementById('statusPet').textContent = `${acao.emoji} ${petAtual.nome} adorou! +${acao.efeito} felicidade`;
    atualizarConquistas();
  }
  const todasConquistas = [
    { id:1, emoji:'🥇', titulo:'Primeiro Cuidado', desc:'Cuide de um pet pela primeira vez' },
    { id:2, emoji:'🏅', titulo:'Adotante Preparado', desc:'Complete 5 cuidados' },
    { id:3, emoji:'🎖️', titulo:'Melhor Amigo', desc:'Alcance 100% de felicidade' }
  ];
  let conquistas = [];
  function atualizarConquistas() {
    if (cuidados >= 1 && !conquistas.includes(1)) conquistas.push(1);
    if (cuidados >= 5 && !conquistas.includes(2)) conquistas.push(2);
    if (felicidade >= 100 && !conquistas.includes(3)) conquistas.push(3);
  }
  function renderConquistas() {
    document.getElementById('listaConquistas').innerHTML = todasConquistas.map(c => {
      const ok = conquistas.includes(c.id);
      return `<div class="conquista ${ok ? '' : 'bloq'}"><span class="emoji">${ok ? c.emoji : '🔒'}</span>
        <div><strong>${c.titulo}</strong><br><span style="font-size:11px;color:#64748B;">${c.desc}</span></div></div>`;
    }).join('');
  }
  document.querySelector('nav button[data-t="conquistas"]').addEventListener('click', renderConquistas);
  renderConquistas();