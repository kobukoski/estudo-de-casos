const artistas = [
    { nome:'Os Garagem', emoji:'🎸', estilo:'Rock', hype:0 },
    { nome:'MC Bairro', emoji:'🎤', estilo:'Rap', hype:0 },
    { nome:'Luna Pop', emoji:'🎹', estilo:'Pop', hype:0 },
    { nome:'DJ Neon', emoji:'🎧', estilo:'Eletrônico', hype:0 }
  ];
  const agenda = [
    { nome:'Festival de Inverno', local:'Praça Central', data:'12/07' },
    { nome:'Noite Cultural', local:'Escola', data:'20/08' },
    { nome:'Festival de Verão', local:'Praia', data:'15/12' }
  ];
  let passes = 0;
  document.getElementById('btnStart').onclick = () => document.getElementById('splash').classList.add('hide');
  document.querySelectorAll('nav button').forEach(btn => {
    btn.onclick = () => {
      document.querySelectorAll('nav button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
      document.getElementById('t-' + btn.dataset.t).classList.add('active');
    };
  });
  const lista = document.getElementById('listaArtistas');
  artistas.forEach((a, i) => {
    const div = document.createElement('div');
    div.className = 'artista';
    div.innerHTML = `<span class="emoji">${a.emoji}</span>
      <div class="info"><strong>${a.nome}</strong><br><small>${a.estilo}</small></div>
      <span class="hype" id="hype${i}">${a.hype} 🔥</span>`;
    div.onclick = () => {
      a.hype += 10;
      passes++;
      document.getElementById(`hype${i}`).textContent = `${a.hype} 🔥`;
      document.getElementById('hype').textContent = passes;
      document.getElementById('passes').textContent = passes;
      atualizarHypeTotal();
    };
    lista.appendChild(div);
  });
  function atualizarHypeTotal() {
    const total = artistas.reduce((s, a) => s + a.hype, 0);
    document.getElementById('hypeTotal').textContent = total;
  }
  const batalha = document.getElementById('batalha');
  batalha.innerHTML = artistas.map((a, i) => `<div class="agenda-item"><strong>${a.emoji} ${a.nome}</strong>
    <small>${a.estilo} — ${a.hype} Hype</small></div>`).join('');
  const agendaEl = document.getElementById('agenda');
  agenda.forEach(a => {
    const div = document.createElement('div');
    div.className = 'agenda-item';
    div.innerHTML = `<strong>${a.nome}</strong><small>📍 ${a.local} • ${a.data}</small>`;
    agendaEl.appendChild(div);
  });
  atualizarHypeTotal();