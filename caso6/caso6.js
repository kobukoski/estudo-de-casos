const livros = [
    { nome:'Mangá Naruto', emoji:'🍥', genero:'Mangá' },
    { nome:'HQ Batman', emoji:'🦇', genero:'HQ' },
    { nome:'Harry Potter', emoji:'🧙', genero:'Fantasia' },
    { nome:'Duna', emoji:'🏜️', genero:'Sci-Fi' },
    { nome:'O Hobbit', emoji:'🗡️', genero:'Fantasia' },
    { nome:'Sherlock', emoji:'🔍', genero:'Suspense' }
  ];
  const cartas = [
    { emoji:'🧙', nome:'Mago' },
    { emoji:'🦸', nome:'Herói' },
    { emoji:'🧝', nome:'Elfo' },
    { emoji:'🐉', nome:'Dragão' },
    { emoji:'🕵️', nome:'Detetive' },
    { emoji:'🚀', nome:'Astronauta' }
  ];
  let cartasColetadas = [], trocados = 0, emprestimos = [];
  document.getElementById('btnStart').onclick = () => document.getElementById('splash').classList.add('hide');
  document.querySelectorAll('nav button').forEach(btn => {
    btn.onclick = () => {
      document.querySelectorAll('nav button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
      document.getElementById('t-' + btn.dataset.t).classList.add('active');
      if (btn.dataset.t === 'album') renderAlbum();
      if (btn.dataset.t === 'perfil') renderPerfil();
    };
  });
  const grid = document.getElementById('livros');
  livros.forEach(l => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `<div class="emoji">${l.emoji}</div><div class="nome">${l.nome}</div><div class="genero">${l.genero}</div>`;
    card.onclick = () => {
      trocados++;
      document.getElementById('trocados').textContent = trocados;
      const nova = cartas[Math.floor(Math.random() * cartas.length)];
      if (!cartasColetadas.includes(nova.emoji)) {
        cartasColetadas.push(nova.emoji);
        document.getElementById('cartas').textContent = cartasColetadas.length;
        document.getElementById('cartas2').textContent = cartasColetadas.length;
        alert(`📖 Você trocou "${l.nome}" e ganhou a carta ${nova.emoji} ${nova.nome}!`);
      } else {
        alert(`📖 Você trocou "${l.nome}"! (carta repetida)`);
      }
      emprestimos.push(l);
      renderEmprestimos();
      const nivel = Math.floor(trocados / 3) + 1;
      document.getElementById('nivel').textContent = nivel;
    };
    grid.appendChild(card);
  });
  function renderEmprestimos() {
    const lista = document.getElementById('listaEmprestimos');
    if (!emprestimos.length) { lista.innerHTML = '<p class="vazio">Nenhum empréstimo ainda.</p>'; return; }
    lista.innerHTML = emprestimos.map(e => `<div class="emprestimo"><span class="emoji">${e.emoji}</span>
      <div class="info"><strong>${e.nome}</strong><br>${e.genero}</div></div>`).join('');
  }
  function renderAlbum() {
    document.getElementById('album').innerHTML = cartas.map(c => {
      const ok = cartasColetadas.includes(c.emoji);
      return `<div class="carta ${ok ? 'ok' : ''}">${ok ? c.emoji : '🔒'}<small>${c.nome}</small></div>`;
    }).join('');
  }
  function renderPerfil() {
    document.getElementById('nivel').textContent = Math.floor(trocados / 3) + 1;
    document.getElementById('trocados').textContent = trocados;
    document.getElementById('cartas2').textContent = cartasColetadas.length;
  }
  renderAlbum(); renderPerfil();