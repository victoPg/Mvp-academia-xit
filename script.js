const produtos = [
  {
    nome: "PLANO PADRÃO",
    preco: 80,
    imagem: "imagens/PLANO PADRÃO.jpg"
  },
  {
    nome: "PLANO PREMIUM",
    preco: 120,
    imagem: "imagens/PLANO PREMIUM.jpg"
  },
  {
    nome: "PLANO PREMIUM PRO",
    preco: 190,
    imagem: "imagens/PLANO PREMIUM PRO.jpg"
  },
  {
    nome: "PLANO ELITE",
    preco: 250,
    imagem: "imagens/PLANO ELITE.jpg"
  }
];

// Cria um card reutilizável para cada produto
function criarCard(produto) {
  const card = document.createElement("article");
  card.className = "card";

  const imagem = document.createElement("img");
  imagem.src = produto.imagem;
  imagem.alt = produto.nome;

  const nome = document.createElement("h3");
  nome.textContent = produto.nome;

  const preco = document.createElement("p");
  preco.className = "preco";
  preco.textContent = produto.preco.toLocaleString(
    "pt-BR",
    { style: "currency", currency: "BRL" }
  );

  const botao = document.createElement("button");
  botao.type = "button";
  botao.textContent = "Ver detalhes";

  botao.addEventListener("click", function() {
    alert("Produto: " + produto.nome);
  });

  card.append(imagem, nome, preco, botao);
  return card;
}

// Exibe cada card no catálogo
function mostrarProdutos() {
  const lista = document.getElementById(
    "lista-produtos"
  );

  produtos.forEach(function(produto) {
    const card = criarCard(produto);
    lista.appendChild(card);
  });
}

mostrarProdutos();