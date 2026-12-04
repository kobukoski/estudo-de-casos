const itens = [
    { nome:'Pilha', emoji:'🔋', pts:5 },
    { nome:'Cabo', emoji:'🔌', pts:3 },
    { nome:'Celular', emoji:'📱', pts:10 },
    { nome:'Fone', emoji:'🎧', pts:4 },
    { nome:'Bateria', emoji:'🔋', pts:6 },
    { nome:'Placa', emoji:'🖥️', pts:8 }
  ];
  const pontos = [
    { nome:'EcoPonto Centro', dist:'0.5 km', emoji:'📍' },
    { nome:'Escola Verde', dist:'1.2 km', emoji:'🏫' },
    { nome:'Praça da Reciclagem', dist:'2.0 km', emoji:'🌳' }
  ];
  const loja = [
    { nome:'Ingresso Cinema', custo:30, emoji:'🎬' },
    { nome:'Brinde Eco', custo:15, emoji:'🎁' },
    { nome:'Desconto Lanchonete', custo:20, emoji:'🍔' }
  ];
  let ecobits = 0, arvoreNivel = 0;
  document.getElementById('btnStart').onclick = () => document.getElementById('splash').classList.add('hide');
  document.querySelectorAll('nav button').forEach(btn => {
    btn.onclick = () => {
      document.querySelectorAll('nav button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
      document.getElementById('t-' + btn.dataset.t).classList.add('active');
    };
  });
  const gridItens = document.getElementById('itens');
  itens.forEach(item => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `<div class="emoji">${item.emoji}</div><div class="nome">${item.nome}</div>
                      <div class="pts">+${item.pts} EcoBits</div>`;
    card.onclick = () => {
      ecobits += item.pts;
      document.getElementById('ecobits').textContent = ecobits;
      arvoreNivel = Math.min(5, arvoreNivel + 1);
      const emojis = ['🌱','🌿','🌳','🌲','🌴','🌺'];
      document.getElementById('arvore').textContent = emojis[arvoreNivel];
      document.getElementById('infoArvore').textContent = `Você reciclou ${arvoreNivel} item(ns)! +${item.pts} EcoBits`;
      document.getElementById('infoDescarte').textContent = `${item.emoji} ${item.nome} reciclado! +${item.pts} EcoBits`;
    };
    gridItens.appendChild(card);
  });
  const listaPontos = document.getElementById('listaPontos');
  pontos.forEach(p => {
    const div = document.createElement('div');
    div.className = 'ponto';
    div.innerHTML = `<span class="emoji">${p.emoji}</span>
      <div class="info-txt"><strong>${p.nome}</strong><br><span class="dist">${p.dist}</span></div>`;
    listaPontos.appendChild(div);
  });
  const listaLoja = document.getElementById('listaLoja');
  loja.forEach(l => {
    const div = document.createElement('div');
    div.className = 'loja-item';
    div.innerHTML = `<span class="emoji">${l.emoji}</span>
      <div class="info-txt"><strong>${l.nome}</strong><br>Custo: ${l.custo} EcoBits</div>
      <button class="btn" style="width:auto;padding:8px 12px;margin:0;font-size:12px;">Trocar</button>`;
    div.querySelector('button').onclick = () => {
      if (ecobits >= l.custo) {
        ecobits -= l.custo;
        document.getElementById('ecobits').textContent = ecobits;
        alert(`✅ Você trocou por ${l.nome}!`);
      } else alert('EcoBits insuficientes!');
    };
    listaLoja.appendChild(div);
  });