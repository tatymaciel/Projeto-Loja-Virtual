// ⏳ Evento load - exibe mensagem ao carregar
window.addEventListener("load", () => {
  alert("Bem-vindo à Taty Maciel Store");
});

// 👆 Evento de clique - Adicionar ao carrinho
document.querySelectorAll(".adicionar").forEach(btn => {
  btn.addEventListener("click", () => {
    alert("Produto adicionado ao carrinho com sucesso!");
  });
});

// 🔍 Mostrar / ocultar detalhes do produto
document.querySelectorAll(".ver-detalhes").forEach(btn => {
  btn.addEventListener("click", (e) => {
    const detalhes = e.target.parentElement.querySelector(".detalhes");
    detalhes.style.display = detalhes.style.display === "block" ? "none" : "block";
  });
});

// ➕➖ Contador de quantidade
document.querySelectorAll(".mais").forEach(btn => {
  btn.addEventListener("click", (e) => {
    const valor = e.target.parentElement.querySelector(".valor");
    valor.textContent = parseInt(valor.textContent) + 1;
  });
});

document.querySelectorAll(".menos").forEach(btn => {
  btn.addEventListener("click", (e) => {
    const valor = e.target.parentElement.querySelector(".valor");
    if (parseInt(valor.textContent) > 1)
      valor.textContent = parseInt(valor.textContent) - 1;
  });
});

// 🗑️ Limpar carrinho com confirmação
document.getElementById("limparCarrinho").addEventListener("click", () => {
  if (confirm("Tem certeza que deseja limpar o carrinho?")) {
    alert("Carrinho limpo com sucesso!");
  }
});

// 🖼️ Troca de imagem com mouseover / mouseout
document.querySelectorAll(".imagem-produto").forEach(img => {
  const original = img.src;
  img.addEventListener("mouseover", () => {
    img.src = "https://via.placeholder.com/200x200.png?text=Promoção+Verão";
  });
  img.addEventListener("mouseout", () => {
    img.src = original;
  });
});

// 📧 Validação de email em tempo real
document.getElementById("email").addEventListener("keyup", (e) => {
  const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.target.value);
  e.target.style.border = emailValido ? "2px solid green" : "2px solid red";
});

// 🔒 Força da senha
document.getElementById("senha").addEventListener("keyup", (e) => {
  const forca = document.getElementById("forcaSenha");
  const senha = e.target.value;
  let nivel = 0;
  if (senha.length > 5) nivel++;
  if (/[A-Z]/.test(senha)) nivel++;
  if (/[0-9]/.test(senha)) nivel++;
  if (/[^A-Za-z0-9]/.test(senha)) nivel++;

  const cores = ["gray", "orange", "yellow", "green"];
  forca.style.background = cores[nivel];
});

// 📤 Envio de formulário com validação
document.getElementById("formCadastro").addEventListener("submit", (e) => {
  const email = document.getElementById("email").value;
  const senha = document.getElementById("senha").value;
  if (!email || senha.length < 6) {
    alert("Preencha corretamente os campos!");
    e.preventDefault();
  } else {
    alert("Cadastro realizado com sucesso!");
  }
});

// 📝 Contador de caracteres
document.getElementById("mensagem").addEventListener("keyup", (e) => {
  const contador = document.getElementById("contador");
  contador.textContent = `${e.target.value.length}/100 caracteres`;
});

// 🔎 Filtro de produtos conforme digita
document.getElementById("search").addEventListener("keyup", (e) => {
  const termo = e.target.value.toLowerCase();
  document.querySelectorAll(".produto").forEach(produto => {
    const nome = produto.dataset.nome.toLowerCase();
    produto.style.display = nome.includes(termo) ? "block" : "none";
  });
});

// ⌨️ Atalho Ctrl + Enter → Adicionar ao carrinho
document.addEventListener("keydown", (e) => {
  if (e.ctrlKey && e.key === "Enter") {
    alert("Atalho: Produto adicionado ao carrinho!");
  }
});

// ⬅️➡️ Navegação por produtos com setas
let indice = 0;
const produtos = document.querySelectorAll(".produto");
document.addEventListener("keydown", (e) => {
  produtos[indice].classList.remove("ativo");
  if (e.key === "ArrowRight") indice = (indice + 1) % produtos.length;
  if (e.key === "ArrowLeft") indice = (indice - 1 + produtos.length) % produtos.length;
  produtos[indice].classList.add("ativo");
});
