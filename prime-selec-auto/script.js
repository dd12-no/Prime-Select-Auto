const $ = (id) => document.getElementById(id);

// 1. Boas-vindas
window.addEventListener("load", () => {
  if (location.search.includes("carro=")) return; // não repete ao voltar do login
  setTimeout(() => alert("Bem-vindo à Prime Selec Auto!"), 300);
});

// 2. Alteração de conteúdo
$("botao-texto").addEventListener("click", () => {
  $("mensagem").textContent = "Obrigado por conhecer nosso trabalho!";
});

// 3. Saiba mais / Ocultar
$("botao-saiba").addEventListener("click", (e) => {
  const extra = $("texto-extra");
  extra.hidden = !extra.hidden;
  e.target.textContent = extra.hidden ? "Saiba mais" : "Ocultar";
  e.target.setAttribute("aria-expanded", String(!extra.hidden));
});

// 4. Modo escuro
$("botao-tema").addEventListener("click", (e) => {
  const escuro = document.body.classList.toggle("escuro");
  e.target.textContent = escuro ? "☀️ Modo Claro" : "🌙 Modo Escuro";
});

// 5. Menu no celular
function mostrarMenu(abrir) {
  $("menu").classList.toggle("aberto", abrir);
  $("botao-menu").setAttribute("aria-expanded", String(abrir));
}
$("botao-menu").addEventListener("click", () => mostrarMenu(!$("menu").classList.contains("aberto")));
document.querySelectorAll("#menu a").forEach((a) => a.addEventListener("click", () => mostrarMenu(false)));

// 6. Filtro de carros
document.querySelectorAll(".filtro").forEach((botao) => {
  botao.addEventListener("click", () => {
    document.querySelectorAll(".filtro").forEach((b) => b.classList.toggle("ativo", b === botao));
    const filtro = botao.dataset.filtro;
    document.querySelectorAll(".carro").forEach((carro) => {
      carro.hidden = filtro !== "todos" && carro.dataset.categoria !== filtro;
    });
  });
});

// 7. "Tenho interesse" preenche a mensagem
document.querySelectorAll(".interesse").forEach((botao) => {
  botao.addEventListener("click", () => {
    $("texto").value = "Olá! Tenho interesse no " + botao.dataset.carro + ".";
    $("contato").scrollIntoView();
    $("nome").focus({ preventScroll: true });
  });
});

// 8. Validação do formulário
$("formulario").addEventListener("submit", (e) => {
  e.preventDefault();
  const regras = [
    ["nome", (v) => v.length >= 3, "Digite seu nome (mínimo de 3 letras)."],
    ["email", (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), "Digite um e-mail válido."],
    ["telefone", (v) => /^\d{10,11}$/.test(v.replace(/[\s()-]/g, "")), "Digite o telefone com DDD."],
    ["texto", (v) => v.length >= 10, "Escreva uma mensagem com pelo menos 10 caracteres."]
  ];
  let erro = "";
  regras.forEach(([id, valido, texto]) => {
    const ok = valido($(id).value.trim());
    $(id).classList.toggle("invalido", !ok);
    if (!ok && !erro) { erro = texto; $(id).focus(); }
  });
  // Ainda não há servidor: a mensagem não é enviada a ninguém.
  $("aviso").textContent = erro || "Dados validados! Atenção: o envio ainda não está ativo, então a mensagem não foi enviada.";
});

$("ano").textContent = new Date().getFullYear();

// 9. Catálogo do carro (aberto para todos, sem cadastro)
const catalogo = $("catalogo");
let escolhido = "";

function abrirCatalogo(nome) {
  const botao = [...document.querySelectorAll(".foto")].find((b) => b.dataset.carro === nome);
  if (!botao || botao.closest(".carro").classList.contains("fora-estoque")) return;
  const dados = CARROS[nome];
  escolhido = nome;
  $("cat-foto").src = botao.querySelector("img").getAttribute("src");
  $("cat-foto").alt = nome;
  $("cat-nome").textContent = nome;
  $("cat-marca").textContent = dados.marca;
  $("cat-categoria").textContent = botao.closest(".carro").querySelector(".etiqueta").textContent;
  $("cat-preco").textContent = dados.preco;
  $("cat-acessorios").replaceChildren(...dados.acessorios.map((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    return li;
  }));
  catalogo.showModal();
}
document.querySelectorAll(".foto").forEach((b) => b.addEventListener("click", () => abrirCatalogo(b.dataset.carro)));
$("fechar").addEventListener("click", () => catalogo.close());
catalogo.addEventListener("click", (e) => { if (e.target === catalogo) catalogo.close(); });

// 10. Comprar: só aqui o cadastro é exigido
$("comprar").addEventListener("click", () => {
  const cliente = Conta.atual();
  if (!cliente) {
    location.href = "login.html?carro=" + encodeURIComponent(escolhido);
    return;
  }
  const texto = `Olá! Sou ${cliente.nome} e quero comprar o ${escolhido}.`;
  window.open("https://wa.me/5511982988102?text=" + encodeURIComponent(texto), "_blank", "noopener");
});

function atualizarConta() {
  const cliente = Conta.atual();
  $("link-conta").textContent = cliente ? "Sair (" + cliente.nome.split(" ")[0] + ")" : "Entrar";
}
$("link-conta").addEventListener("click", async (e) => {
  if (!Conta.atual()) return;
  e.preventDefault();
  const saindo = Conta.sair();
  atualizarConta();
  await saindo;
});
atualizarConta();
const revisar = () => Conta.validar().then(atualizarConta);
revisar();
setInterval(revisar, 5 * 60 * 1000);

// 11. Estoque e preços vindos do Supabase
async function carregarEstoque() {
  try {
    const linhas = await api("/rest/v1/carros_estoque?select=marca,modelo,preco&vendido=eq.false&order=preco.asc");
    const disponiveis = new Map();
    linhas.forEach((c) => {
      const nome = c.marca + " " + c.modelo;
      if (!disponiveis.has(nome)) disponiveis.set(nome, Number(c.preco)); // menor preço do modelo
    });
    document.querySelectorAll(".carro").forEach((cartao) => {
      const nome = cartao.querySelector(".foto").dataset.carro;
      cartao.classList.toggle("fora-estoque", !disponiveis.has(nome));
      if (disponiveis.has(nome)) {
        CARROS[nome].preco = disponiveis.get(nome).toLocaleString("pt-BR",
          { style: "currency", currency: "BRL", maximumFractionDigits: 2 });
      }
    });
    $("status-estoque").textContent = disponiveis.size ? "" : "Nenhum carro disponível no momento.";
  } catch (erro) {
    console.error("Erro ao consultar o estoque:", erro.message);
    Object.values(CARROS).forEach((c) => (c.preco = "Sob consulta"));
    $("status-estoque").textContent = "Não foi possível consultar o estoque. Confirme disponibilidade e preço com a loja.";
  }
}

carregarEstoque().then(() => {
  const pedido = new URLSearchParams(location.search).get("carro");
  if (pedido) abrirCatalogo(pedido);
});
