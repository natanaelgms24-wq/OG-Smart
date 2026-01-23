/* ================= CONFIG ================= */
const phone = '5547988624469';
const LIMITE_CARRINHO = 30;

/* ================= CARRINHO ================= */
let cart = [];

/* ================= PRODUTOS ================= */
const products = [

  /* ================= IPHONE ================= */
 { name:'iPhone 13 128GB', price:'R$ 3.150,00', category:'iPhone', color:'PRETO', images:['imagens/ip13_1.jpg','imagens/ip13_2.jpg','imagens/ip13_3.jpg'] },
  { name:'iPhone 15 128GB', price:'R$ 4.100,00', category:'iPhone', color:'PRETO, ROSA, AZUL', images:['imagens/ip15_1.jpg','imagens/ip15_2.jpg','imagens/ip15_3.jpg'] },
  { name:'iPhone 16 128GB', price:'R$ 4.690,00', category:'iPhone', color:'PRETO E ROSA', images:['imagens/ip16_1.jpg','imagens/ip16_2.jpg','imagens/ip16_3.jpg'] },
  { name:'iPhone 16 256GB', price:'R$ 5.300,00', category:'iPhone', color:'PRETO E BRANCO', images:['imagens/ip16_4.jpg','imagens/ip16_5.jpg','imagens/ip16_6.jpg'] },
  { name:'iPhone 16 Pro Max 256GB', price:'R$ 7.990,00', category:'iPhone', color:'PRETO', images:['imagens/ip16pm_1.jpg','imagens/ip16pm_2.jpg','imagens/ip16pm_3.jpg'] },
  { name:'iPhone 17 Pro 256GB', price:'R$ 8.300,00', category:'iPhone', color:'PRETO', images:['imagens/ip17p_1.jpg','imagens/ip17p_2.jpg','imagens/ip17p_3.jpg'] },
  { name:'iPhone 17 Pro Max 256GB', price:'R$ 9.300,00', category:'iPhone', color:'PRETO', images:['imagens/ip17pm_1.jpg','imagens/ip17pm_2.jpg','imagens/ip17pm_3.jpg'] },

  /* ================= PERFUMES ================= */
  { name:'Orientica Amber Rouge', price:'R$ 380,00', category:'Perfumes', images:['imagens/orientica1.jpg','imagens/orientica2.jpg','imagens/orientica3.jpg'] },
  { name:'Hugo Boss Bottled', price:'R$ 345,00', category:'Perfumes', images:['imagens/hugo1.jpg','imagens/hugo2.jpg','imagens/hugo3.jpg'] },
  { name:'Dance Shakira Midnight', price:'R$ 160,00', category:'Perfumes', images:['imagens/shakira1.jpg','imagens/shakira2.jpg','imagens/shakira3.jpg'] },
  { name:'CH Carolina Herrera', price:'R$ 387,00', category:'Perfumes', images:['imagens/ch1.jpg','imagens/ch2.jpg','imagens/ch3.jpg'] },
  { name:'Tommy For Man', price:'R$ 260,00', category:'Perfumes', images:['imagens/tommy1.jpg','imagens/tommy2.jpg','imagens/tommy3.jpg'] },
  { name:'Azzaro Wanted', price:'R$ 295,00', category:'Perfumes', images:['imagens/azzaro1.jpg','imagens/azzaro2.jpg','imagens/azzaro3.jpg'] },
  { name:'Phantom Paco Rabanne', price:'R$ 394,00', category:'Perfumes', images:['imagens/phantom1.jpg','imagens/phantom2.jpg','imagens/phantom3.jpg'] },
  { name:'Invictus Paco Rabanne', price:'R$ 440,00', category:'Perfumes', images:['imagens/invictus1.jpg','imagens/invictus2.jpg','imagens/invictus3.jpg'] },
  { name:'Le Male JPG', price:'R$ 380,00', category:'Perfumes', images:['imagens/lemale1.jpg','imagens/lemale2.jpg','imagens/lemale3.jpg'] },
  { name:'Lady Million', price:'R$ 506,00', category:'Perfumes', images:['imagens/lady1.jpg','imagens/lady2.jpg','imagens/lady3.jpg'] },
  { name:'XS Paco Rabanne', price:'R$ 349,00', category:'Perfumes', images:['imagens/xs1.jpg','imagens/xs2.jpg','imagens/xs3.jpg'] },
  { name:'Armaf Club de Nuit', price:'R$ 280,00', category:'Perfumes', images:['imagens/armaf1.jpg','imagens/armaf2.jpg','imagens/armaf3.jpg'] },
  { name:'Lattafa Yara', price:'R$ 280,00', category:'Perfumes', images:['imagens/yara1.jpg','imagens/yara2.jpg','imagens/yara3.jpg'] },
  { name:'Al Wataniah', price:'R$ 210,00', category:'Perfumes', images:['imagens/alw1.jpg','imagens/alw2.jpg','imagens/alw3.jpg'] },

  /* ================= REDMI ================= */
  { name:'Redmi A5 64/3', price:'R$ 720,00', category:'Redmi', color:'PRETO', images:['imagens/a5_1.jpg','imagens/a5_2.jpg','imagens/a5_3.jpg'] },
  { name:'Redmi A5 128/4', price:'R$ 830,00', category:'Redmi', color:'PRETO', images:['imagens/a5b_1.jpg','imagens/a5b_2.jpg','imagens/a5b_3.jpg'] },
  { name:'Redmi 13X 256/8', price:'R$ 1.020,00', category:'Redmi', color:'PRETO', images:['imagens/13x_1.jpg','imagens/13x_2.jpg','imagens/13x_3.jpg'] },
  { name:'Redmi 15C 128/4', price:'R$ 910,00', category:'Redmi', color:'PRETO', images:['imagens/15c_1.jpg','imagens/15c_2.jpg','imagens/15c_3.jpg'] },
  { name:'Redmi 15C 128/6', price:'R$ 990,00', category:'Redmi', color:'PRETO', images:['imagens/15c6_1.jpg','imagens/15c6_2.jpg','imagens/15c6_3.jpg'] },
  { name:'Redmi 15C 256/8', price:'R$ 1.040,00', category:'Redmi', color:'PRETO', images:['imagens/15c8_1.jpg','imagens/15c8_2.jpg','imagens/15c8_3.jpg'] },
  { name:'Redmi Note 14 4G 128/6', price:'R$ 1.120,00', category:'Redmi', color:'PRETO', images:['imagens/n14_1.jpg','imagens/n14_2.jpg','imagens/n14_3.jpg'] },
  { name:'Redmi Note 14 5G 256/8', price:'R$ 1.550,00', category:'Redmi', color:'PRETO', images:['imagens/n145g_1.jpg','imagens/n145g_2.jpg','imagens/n145g_3.jpg'] },
  { name:'Redmi Note 14 Pro Plus 5G 512/12', price:'R$ 2.550,00', category:'Redmi', color:'PRETO', images:['imagens/n14pp_1.jpg','imagens/n14pp_2.jpg','imagens/n14pp_3.jpg'] },
  { name:'REDMI NOTE 15 4G 256/8', price:'R$ 1.510,00', category:'Redmi', color:'PRETO', images:['imagens/n145pp_1.jpg','imagens/n15pp_2.jpg','imagens/n15pp_3.jpg'] },
  { name:'REDMI NOTE 15 5G 256/8', price:'R$ 1.750,00', category:'Redmi', color:'PRETO, ROXO', images:['imagens/n155pp_1.jpg','imagens/n155pp_2.jpg','imagens/n155pp_3.jpg'] },


  /* ================= POCO ================= */
  { name:'Poco C71 64/3', price:'R$ 720,00', category:'Poco', color:'PRETO', images:['imagens/c71_1.jpg','imagens/c71_2.jpg','imagens/c71_3.jpg'] },
  { name:'Poco C85 128/6', price:'R$ 910,00', category:'Poco', color:'PRETO', images:['imagens/c85_1.jpg','imagens/c85_2.jpg','imagens/c85_3.jpg'] },
  { name:'Poco M7 Pro 5G 512/12', price:'R$ 1.680,00', category:'Poco', color:'PRETO', images:['imagens/m7_1.jpg','imagens/m7_2.jpg','imagens/m7_3.jpg'] },
  { name:'Poco X7 Pro 5G 512/12', price:'R$ 2.460,00', category:'Poco', color:'PRETO', images:['imagens/x7p_1.jpg','imagens/x7p_2.jpg','imagens/x7p_3.jpg'] },
  { name:'Poco F7 Pro 5G 512/12', price:'R$ 3.410,00', category:'Poco', color:'PRETO', images:['imagens/f7_1.jpg','imagens/f7_2.jpg','imagens/f7_3.jpg'] },

  /* ================= SAMSUNG ================= */
  { name:'Samsung A07 128/4', price:'R$ 890,00', category:'Samsung', color:'PRETO', images:['imagens/a07_1.jpg','imagens/a07_2.jpg','imagens/a07_3.jpg'] },
  { name:'Samsung A16 128/4', price:'R$ 1.090,00', category:'Samsung', color:'PRETO', images:['imagens/a16_1.jpg','imagens/a16_2.jpg','imagens/a16_3.jpg'] },
  { name:'Samsung A36 5G', price:'R$ 1.690,00', category:'Samsung', color:'PRETO', images:['imagens/a36_1.jpg','imagens/a36_2.jpg','imagens/a36_3.jpg'] },
  { name:'Samsung A56 5G 256/8', price:'R$ 2.090,00', category:'Samsung', color:'PRETO', images:['imagens/a56_1.jpg','imagens/a56_2.jpg','imagens/a56_3.jpg'] },

  /* ================= MOTOROLA ================= */
  { name:'Motorola G05 128/4', price:'R$ 839,00', category:'Motorola', color:'PRETO', images:['imagens/g05_1.jpg','imagens/g05_2.jpg','imagens/g05_3.jpg'] },
  { name:'Motorola G34 5G', price:'R$ 1.225,00', category:'Motorola', color:'PRETO', images:['imagens/g34_1.jpg','imagens/g34_2.jpg','imagens/g34_3.jpg'] },

  /* ================= JBL ================= */
  { name:'JBL Charge 6 Essential 2', price:'R$ 790,00', category:'JBL', color:'PRETO', images:['imagens/jblc6_1.jpg','imagens/jblc6_2.jpg','imagens/jblc6_3.jpg'] },
  { name:'JBL Tune 520BT Azul', price:'R$ 234,00', category:'JBL', color:'PRETO', images:['imagens/520az_1.jpg','imagens/520az_2.jpg','imagens/520az_3.jpg'] },
  { name:'JBL Tune 520BT Branco', price:'R$ 234,00', category:'JBL', color:'PRETO', images:['imagens/520br_1.jpg','imagens/520br_2.jpg','imagens/520br_3.jpg'] },
  { name:'JBL Wave Buds 2 NC', price:'R$ 269,00', category:'JBL', color:'PRETO', images:['imagens/buds_1.jpg','imagens/buds_2.jpg','imagens/buds_3.jpg'] },
  { name:'JBL Wave Beam 2 NC', price:'R$ 289,00', category:'JBL', color:'PRETO', images:['imagens/beam_1.jpg','imagens/beam_2.jpg','imagens/beam_3.jpg'] },
  { name:'JBL Flip 7 Preto', price:'R$ 809,00', category:'JBL', color:'PRETO', images:['imagens/flip7_1.jpg','imagens/flip7_2.jpg','imagens/flip7_3.jpg'] },
  { name:'JBL Boombox 4 Preto', price:'R$ 2.990,00', category:'JBL', color:'PRETO', images:['imagens/boombox_1.jpg','imagens/boombox_2.jpg','imagens/boombox_3.jpg'] },

];

/* ================= MOSTRAR PRODUTOS ================= */
function mostrarProdutos(lista) {
  const container = document.getElementById('products');
  container.innerHTML = '';

  lista.forEach((p, index) => {
    const card = document.createElement('div');
    card.className = 'card';

    card.innerHTML = `
      <img src="${p.images[0]}" onclick="abrirProdutoModal(${index})">
      <h3>${p.name}</h3>
      <p class="price">${p.price}</p>
      <button class="btn-cart" onclick="addCart('${p.name}','${p.price}')">Carrinho</button>
      <button class="btn-wpp" onclick="window.open('https://wa.me/${phone}?text=${encodeURIComponent('Olá, quero o ' + p.name)}')">WhatsApp</button>
    `;

    container.appendChild(card);
  });
}

/* ================= FILTRO ================= */
function filtrar(cat) {
  if (cat === 'Todos') {
    mostrarProdutos(products);
  } else {
    mostrarProdutos(products.filter(p => p.category === cat));
  }
}

/* ================= CONTADOR ================= */
function totalItensCarrinho() {
  return cart.reduce((t, i) => t + i.qtd, 0);
}

function atualizarContador() {
  document.getElementById('count').innerText = totalItensCarrinho();
}

/* ================= MAIOR A MENOR ================= */
// ORDENAR MENOR → MAIOR
function ordenarMenorMaior() {
  const ordenados = [...products].sort(
    (a, b) => converterPreco(a.price) - converterPreco(b.price)
  );
  mostrarProdutos(ordenados);
}

/*================= Abaixar o App =================*/
let deferredPrompt;

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;

  const btn = document.getElementById('btnInstalar');
  btn.style.display = 'block';

  btn.addEventListener('click', () => {
    btn.style.display = 'none';
    deferredPrompt.prompt();

    deferredPrompt.userChoice.then(() => {
      deferredPrompt = null;
    });
  });
});

// ORDENAR MAIOR → MENOR
function ordenarMaiorMenor() {
  const ordenados = [...products].sort(
    (a, b) => converterPreco(b.price) - converterPreco(a.price)
  );
  mostrarProdutos(ordenados);
}

function converterPreco(preco) {
  return Number(
    preco
      .replace('R$', '')
      .replace(/\./g, '')
      .replace(',', '.')
      .trim()
  );
}

/* ================= ADICIONAR AO CARRINHO (LIMITE REAL) ================= */
function addCart(name, price) {

  const totalAtual = totalItensCarrinho();

  if (totalAtual >= LIMITE_CARRINHO) {
    alert(`🚫 Limite máximo de ${LIMITE_CARRINHO} itens no carrinho`);
    return;
  }

  const item = cart.find(i => i.name === name);

  if (item) {
    item.qtd++;
  } else {
    cart.push({ name, price, qtd: 1 });
  }

  atualizarContador();
}

/* ================= MODAL CARRINHO ================= */
function verCarrinho() {
  const modal = document.getElementById('cart-modal');
  const list = document.getElementById('cart-list');
  list.innerHTML = '';

  cart.forEach(item => {
    const li = document.createElement('li');
    li.textContent = `${item.name} - ${item.price} (x${item.qtd})`;
    list.appendChild(li);
  });

  modal.style.display = 'flex';
}

function fecharCarrinho() {
  document.getElementById('cart-modal').style.display = 'none';
}

function enviarWhatsAppCarrinho() {
  if (cart.length === 0) return;

  let texto = 'Olá, tenho interesse nos produtos:\n';
  cart.forEach(item => {
    texto += `- ${item.name} ${item.price} x${item.qtd}\n`;
  });

  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(texto)}`);
}

/* ================= MODAL PRODUTO ================= */
function abrirProdutoModal(index) {
  const p = products[index];

  document.getElementById('produto-modal').style.display = 'flex';
  document.getElementById('imgPrincipalModal').src = p.images[0];
  document.getElementById('nomeProdutoModal').innerText = p.name;
  document.getElementById('precoProdutoModal').innerText = p.price;
  document.getElementById('CoresModal').innerText = p.color || '';

  const thumbs = document.getElementById('thumbsModal');
  thumbs.innerHTML = '';

  p.images.forEach(src => {
    const img = document.createElement('img');
    img.src = src;
    img.onclick = () => document.getElementById('imgPrincipalModal').src = src;
    thumbs.appendChild(img);
  });

  document.getElementById('btnAddCarrinhoModal').onclick = () => addCart(p.name, p.price);
  document.getElementById('btnWhatsModal').onclick = () =>
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent('Olá, quero o ' + p.name)}`);
}

function fecharModal() {
  document.getElementById('produto-modal').style.display = 'none';
}

/* ================= AVISO ================= */
window.onload = () => {
  mostrarProdutos(products);
  document.getElementById('novoProdutoAviso').style.display = 'flex';
};

function fecharAviso() {
  document.getElementById('novoProdutoAviso').style.display = 'none';
}