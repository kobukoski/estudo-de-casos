const itens = [
    { nome:'X-Burguer', emoji:'🍔', preco:12 },
    { nome:'Coxinha', emoji:'🍗', preco:6.5 },
    { nome:'Pastel', emoji:'🥟', preco:7 },
    { nome:'Suco', emoji:'🍊', preco:5 },
    { nome:'Refri', emoji:'🥤', preco:4.5 },
    { nome:'Brownie', emoji:'🍫', preco:6 }
  ];
  let combo = [], moedas = 0, pedidos = 0;
  
  document.getElementById('btnStart').onclick = () => {
    document.getElementById('splash').classList.add('hide');
  };
  document.querySelectorAll('nav button').forEach(btn => {
    btn.onclick = () => {
      document.querySelectorAll('nav button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
      document.getElementById('t-' + btn.dataset.t).classList.add('active');
    };
  });
  const menu = document.getElementById('menu');
  itens.forEach(item => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `<div class="emoji">${item.emoji}</div><div class="nome">${item.nome}</div>
                      <div class="preco">R$ ${item.preco.toFixed(2).replace('.',',')}</div>`;
    card.onclick = () => {
      if (combo.some(c => c.nome === item.nome)) return alert('Já está no combo!');
      combo.push(item); atualizarCombo(); card.classList.add('selected');
    };
    menu.appendChild(card);
  });
  function atualizarCombo() {
    const resumo = document.getElementById('resumo');
    if (!combo.length) { resumo.innerHTML = '<p>Nenhum item selecionado.</p>'; return; }
    let total = 0, html = '';
    combo.forEach(i => { total += i.preco; html += `<p>${i.emoji} ${i.nome} — R$ ${i.preco.toFixed(2).replace('.',',')}</p>`; });
    html += `<p class="total">Total: R$ ${total.toFixed(2).replace('.',',')}</p>`;
    resumo.innerHTML = html;
  }
  document.getElementById('btnPedido').onclick = () => {
    if (!combo.length) return alert('Monte seu combo primeiro!');
    const total = combo.reduce((s,i) => s + i.preco, 0);
    moedas += Math.round(total);
    pedidos++;
    document.getElementById('moedas').textContent = moedas;
    const letra = 'ABCD'[Math.floor(Math.random()*4)];
    const num = Math.floor(Math.random()*90) + 10;
    const cor = ['#EF4444','#F97316','#10B981','#3B82F6'][Math.floor(Math.random()*4)];
    document.getElementById('areaSenha').innerHTML = `
      <div class="ticket">
        <div>Senha de Retirada</div>
        <div class="senha" style="color:${cor}">${letra}-${num}</div>
        <div class="timer" id="timer">12:00</div>
        <div>Total: R$ ${total.toFixed(2).replace('.',',')}</div>
        <div>+${Math.round(total)} FomeCoins 🪙</div>
      </div>`;
    let seg = 720;
    clearInterval(window._timer);
    window._timer = setInterval(() => {
      seg--; if (seg < 0) return clearInterval(window._timer);
      const m = Math.floor(seg/60), s = seg%60;
      const el = document.getElementById('timer');
      if (el) el.textContent = `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
    }, 1000);
    combo = []; atualizarCombo();
    document.querySelectorAll('#menu .card').forEach(c => c.classList.remove('selected'));
    document.querySelectorAll('nav button').forEach(b => b.classList.remove('active'));
    document.querySelector('nav button[data-t="senha"]').classList.add('active');
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById('t-senha').classList.add('active');
  };
  function atualizarFigs() {
    const figs = document.getElementById('figs');
    figs.innerHTML = '';
    for (let i = 1; i <= 6; i++) {
      const f = document.createElement('div');
      f.className = 'fig' + (i <= pedidos ? ' ok' : '');
      f.textContent = '⭐';
      figs.appendChild(f);
    }
  }
  atualizarFigs();
  document.querySelector('nav button[data-t="clube"]').addEventListener('click', atualizarFigs);