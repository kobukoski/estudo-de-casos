let hp = 100, xp = 0, medalhas = [];
document.getElementById('btnStart').onclick = () => document.getElementById('splash').classList.add('hide');
document.querySelectorAll('nav button').forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll('nav button').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById('t-' + btn.dataset.t).classList.add('active');
  };
});
const missoes = [
  { id:1, materia:'Lógica', monstro:'🐉', nome:'Dragão do Loop', hpMax:60, hpAtual:60,
    perguntas:[
      { p:'O que é um algoritmo?', op:['Linguagem','Sequência de passos','Computador'], ok:1 },
      { p:'Qual estrutura repete código?', op:['if','for','var'], ok:1 },
      { p:'=== compara?', op:['Só valor','Valor e tipo','Soma'], ok:1 }
    ]},
  { id:2, materia:'Matemática', monstro:'👾', nome:'Espectro das Equações', hpMax:50, hpAtual:50,
    perguntas:[
      { p:'7 × 8 = ?', op:['54','56','64'], ok:1 },
      { p:'√81 = ?', op:['7','8','9'], ok:2 },
      { p:'x + 5 = 12 → x?', op:['7','5','17'], ok:0 }
    ]},
  { id:3, materia:'História', monstro:'🦂', nome:'Escorpião do Passado', hpMax:60, hpAtual:60,
    perguntas:[
      { p:'Brasil "descoberto" em?', op:['1500','1822','1889'], ok:0 },
      { p:'Proclamou a República?', op:['D. Pedro I','Deodoro','Tiradentes'], ok:1 },
      { p:'1º presidente?', op:['Vargas','Deodoro','D. Pedro II'], ok:1 }
    ]}
];
let missaoAtual = null, perguntaIdx = 0;
function atualizarStatus() {
  document.getElementById('hpTxt').textContent = hp;
  document.getElementById('xpTxt').textContent = xp;
  document.getElementById('hpBar').style.width = hp + '%';
  document.getElementById('xpBar').style.width = xp + '%';
  if (xp >= 100) { xp -= 100; hp = Math.min(100, hp + 10); alert('🎉 Subiu de nível! +10 HP'); atualizarStatus(); }
}
function renderMissoes() {
  const lista = document.getElementById('listaMissoes');
  lista.innerHTML = '';
  missoes.forEach(m => {
    const morto = m.hpAtual <= 0;
    const div = document.createElement('div');
    div.className = 'missao' + (morto ? ' derrotado' : '');
    div.innerHTML = `<div class="topo"><span>📚 ${m.materia}</span><span class="monstro">${m.monstro}</span></div>
      <div style="font-size:11px;color:#64748B;">${m.nome} — HP ${m.hpAtual}/${m.hpMax}</div>
      <div class="barra-mini"><span style="width:${(m.hpAtual/m.hpMax)*100}%"></span></div>
      <button ${morto ? 'disabled' : ''}>${morto ? '✅ Concluído' : 'Iniciar Batalha'}</button>`;
    if (!morto) div.querySelector('button').onclick = () => iniciarBatalha(m);
    lista.appendChild(div);
  });
}
function iniciarBatalha(m) {
  missaoAtual = m; perguntaIdx = 0;
  document.querySelectorAll('nav button').forEach(b => b.classList.remove('active'));
  document.querySelector('nav button[data-t="quiz"]').classList.add('active');
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById('t-quiz').classList.add('active');
  renderPergunta();
}
function renderPergunta() {
  const area = document.getElementById('areaQuiz');
  if (!missaoAtual) return;
  if (perguntaIdx >= missaoAtual.perguntas.length) {
    const venceu = missaoAtual.hpAtual <= 0;
    area.innerHTML = `<div class="quiz"><p class="pergunta">${venceu ? '🏆 Você derrotou ' + missaoAtual.nome + '!' : '😅 Não foi dessa vez...'}</p>
      <button onclick="voltarMapa()" style="width:100%;padding:12px;border:none;border-radius:10px;background:#7C3AED;color:#fff;font-weight:800;cursor:pointer;">Voltar ao Mapa</button></div>`;
    return;
  }
  const q = missaoAtual.perguntas[perguntaIdx];
  area.innerHTML = `<div class="quiz">
    <div style="font-size:12px;color:#64748B;margin-bottom:6px;">${missaoAtual.monstro} ${missaoAtual.nome} — HP ${missaoAtual.hpAtual}/${missaoAtual.hpMax}</div>
    <p class="pergunta">${q.p}</p>
    ${q.op.map((o,i) => `<button class="opcao" data-i="${i}">${o}</button>`).join('')}</div>`;
  area.querySelectorAll('.opcao').forEach(b => b.onclick = () => responder(Number(b.dataset.i), b));
}
function responder(i, btn) {
  const q = missaoAtual.perguntas[perguntaIdx];
  const area = document.getElementById('areaQuiz');
  area.querySelectorAll('.opcao').forEach(b => b.disabled = true);
  if (i === q.ok) {
    btn.classList.add('certa');
    missaoAtual.hpAtual = Math.max(0, missaoAtual.hpAtual - Math.ceil(missaoAtual.hpMax / missaoAtual.perguntas.length));
    xp += 10;
    if (missaoAtual.hpAtual <= 0 && !medalhas.includes(missaoAtual.id)) { medalhas.push(missaoAtual.id); xp += 20; }
  } else {
    btn.classList.add('errada');
    area.querySelectorAll('.opcao')[q.ok].classList.add('certa');
    hp = Math.max(0, hp - 10);
  }
  atualizarStatus(); perguntaIdx++;
  setTimeout(() => {
    if (hp <= 0) {
      area.innerHTML = `<div class="quiz"><p class="pergunta">💀 Herói derrotado!</p>
        <button onclick="reviver()" style="width:100%;padding:12px;border:none;border-radius:10px;background:#EF4444;color:#fff;font-weight:800;cursor:pointer;">Reviver</button></div>`;
    } else renderPergunta();
  }, 900);
}
function reviver() { hp = 100; atualizarStatus(); voltarMapa(); }
function voltarMapa() {
  missaoAtual = null; renderMissoes();
  document.querySelectorAll('nav button').forEach(b => b.classList.remove('active'));
  document.querySelector('nav button[data-t="mapa"]').classList.add('active');
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById('t-mapa').classList.add('active');
}
const todasMedalhas = [
  { id:1, e:'🥇', t:'Caçador de Dragões' },
  { id:2, e:'🏅', t:'Mestre das Equações' },
  { id:3, e:'🎖️', t:'Guardião do Passado' }
];
function renderMedalhas() {
  document.getElementById('listaMedalhas').innerHTML = todasMedalhas.map(m => {
    const ok = medalhas.includes(m.id);
    return `<div class="medalha ${ok ? '' : 'bloq'}"><span class="emoji">${ok ? m.e : '🔒'}</span>${m.t}</div>`;
  }).join('');
}
document.querySelector('nav button[data-t="medalhas"]').addEventListener('click', renderMedalhas);
renderMissoes(); renderMedalhas(); atualizarStatus();