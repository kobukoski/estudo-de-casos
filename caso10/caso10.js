let energia = 0, construcoes = ['🏝️'], humorSel = null, respirando = false;
document.getElementById('btnStart').onclick = () => document.getElementById('splash').classList.add('hide');
document.querySelectorAll('nav button').forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll('nav button').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById('t-' + btn.dataset.t).classList.add('active');
    if (btn.dataset.t === 'ilha') renderIlha();
  };
});
function ganharEnergia(qtd, construcao) {
  energia += qtd;
  document.getElementById('energia').textContent = energia;
  if (construcao && !construcoes.includes(construcao)) {
    construcoes.push(construcao); renderIlha();
  }
}
function renderIlha() {
  document.getElementById('construcoes').innerHTML = construcoes.map(c => `<span>${c}</span>`).join('');
  document.getElementById('msgIlha').textContent = construcoes.length <= 1
    ? 'Complete hábitos para construir sua ilha!'
    : `Sua ilha tem ${construcoes.length - 1} construção(ões) 🌱`;
}
const humores = [
  { e:'😄', t:'Ótimo' }, { e:'🙂', t:'Bem' }, { e:'😐', t:'Neutro' },
  { e:'😔', t:'Triste' }, { e:'😰', t:'Ansioso' }
];
const humoresEl = document.getElementById('humores');
humores.forEach(h => {
  const d = document.createElement('div');
  d.className = 'humor';
  d.innerHTML = `<div class="e">${h.e}</div><div class="t">${h.t}</div>`;
  d.onclick = () => {
    document.querySelectorAll('.humor').forEach(x => x.classList.remove('sel'));
    d.classList.add('sel'); humorSel = h;
  };
  humoresEl.appendChild(d);
});
document.getElementById('btnHumor').onclick = () => {
  if (!humorSel) return alert('Escolha um humor primeiro!');
  ganharEnergia(5, null);
  alert(`Humor "${humorSel.t}" registrado! +5 energia ✨`);
  humorSel = null;
  document.querySelectorAll('.humor').forEach(x => x.classList.remove('sel'));
};
const bolha = document.getElementById('bolha');
const txtRespira = document.getElementById('txtRespira');
document.getElementById('btnRespira').onclick = () => {
  if (respirando) return;
  respirando = true;
  document.getElementById('btnRespira').disabled = true;
  let ciclos = 0;
  const ciclo = () => {
    if (ciclos >= 3) {
      txtRespira.textContent = 'Muito bem! Você concluiu a pausa 🧘';
      ganharEnergia(10, '🌳');
      respirando = false;
      document.getElementById('btnRespira').disabled = false;
      bolha.className = 'bolha';
      return;
    }
    ciclos++;
    txtRespira.textContent = 'Inspire... 🌬️';
    bolha.className = 'bolha inspira';
    setTimeout(() => {
      txtRespira.textContent = 'Expire... 😮‍💨';
      bolha.className = 'bolha expira';
      setTimeout(ciclo, 4000);
    }, 4000);
  };
  ciclo();
};
document.getElementById('btnDiario').onclick = () => {
  const input = document.getElementById('inputDiario');
  const texto = input.value.trim();
  if (!texto) return alert('Escreva algo positivo!');
  const p = document.createElement('p');
  p.textContent = '💚 ' + texto;
  document.getElementById('listaDiario').prepend(p);
  input.value = '';
  ganharEnergia(3, '🌸');
};
renderIlha();