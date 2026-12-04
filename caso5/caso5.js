let golsA = 0, golsB = 0, palpites = {};
document.getElementById('btnStart').onclick = () => document.getElementById('splash').classList.add('hide');
document.querySelectorAll('nav button').forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll('nav button').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById('t-' + btn.dataset.t).classList.add('active');
  };
});
const jogos = [
  { a:'🦁 1º Ano A', b:'🦅 2º Ano B', horario:'19:00', local:'Quadra Principal' },
  { a:'🐺 3º Ano C', b:'🐉 1º Ano D', horario:'20:00', local:'Quadra 2' },
  { a:'🦈 2º Ano A', b:'🐻 3º Ano B', horario:'21:00', local:'Quadra Principal' }
];
const listaJogos = document.getElementById('listaJogos');
jogos.forEach((j, i) => {
  const div = document.createElement('div');
  div.className = 'jogo';
  div.innerHTML = `<div class="confronto"><span>${j.a}</span>
    <span class="gols">${i === 0 ? '<span id="jA">0</span> x <span id="jB">0</span>' : '— x —'}</span>
    <span>${j.b}</span></div>
    <div class="info">⏰ ${j.horario} • 📍 ${j.local}</div>
    ${i === 0 ? `<div class="botoes"><button class="mais" data-time="A">+ Gol ${j.a.split(' ')[0]}</button>
      <button class="mais" data-time="B">+ Gol ${j.b.split(' ')[0]}</button></div>` : ''}`;
  listaJogos.appendChild(div);
});
document.querySelectorAll('.botoes .mais').forEach(btn => {
  btn.onclick = () => {
    if (btn.dataset.time === 'A') { golsA++; document.getElementById('golsA').textContent = golsA; }
    else { golsB++; document.getElementById('golsB').textContent = golsB; }
    const jA = document.getElementById('jA'), jB = document.getElementById('jB');
    if (jA) jA.textContent = golsA;
    if (jB) jB.textContent = golsB;
  };
});
document.querySelectorAll('.palpite .opcoes').forEach(grupo => {
  grupo.querySelectorAll('button').forEach(btn => {
    btn.onclick = () => {
      grupo.querySelectorAll('button').forEach(b => b.classList.remove('sel'));
      btn.classList.add('sel');
      palpites[grupo.parentElement.querySelector('p').textContent] = btn.textContent;
    };
  });
});
document.getElementById('btnPalpite').onclick = () => {
  if (Object.keys(palpites).length < 2) return alert('Responda todos os palpites!');
  alert('Palpite enviado! +50 pontos de torcida 🎉');
  palpites = {};
  document.querySelectorAll('.palpite .opcoes button').forEach(b => b.classList.remove('sel'));
};
const ranking = [
  { nome:'Lucas "Canhota"', pts: 42 },
  { nome:'Bia "Paredão"', pts: 38 },
  { nome:'Rafa "Artilheiro"', pts: 35 },
  { nome:'Duda "Muralha"', pts: 31 },
  { nome:'Igor "Meia"', pts: 27 }
];
const listaRank = document.getElementById('listaRank');
ranking.forEach((r, i) => {
  const div = document.createElement('div');
  div.className = 'rank';
  div.innerHTML = `<span class="pos">${i + 1}º</span><span class="nome">${r.nome}</span><span class="pts">${r.pts} pts</span>`;
  listaRank.appendChild(div);
});