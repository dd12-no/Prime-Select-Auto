const $ = (id) => document.getElementById(id);
const carro = new URLSearchParams(location.search).get("carro");

function aba(cadastro) {
  $("form-cadastro").hidden = !cadastro;
  $("form-entrar").hidden = cadastro;
  $("aba-cadastro").classList.toggle("ativo", cadastro);
  $("aba-entrar").classList.toggle("ativo", !cadastro);
  $("aviso").textContent = "";
}
$("aba-entrar").addEventListener("click", () => aba(false));
$("aba-cadastro").addEventListener("click", () => aba(true));

function mensagem(erro) {
  const textos = {
    invalid_credentials: "E-mail ou senha incorretos.",
    email_not_confirmed: "Confirme seu e-mail antes de entrar.",
    user_already_exists: "E-mail já cadastrado. Clique em Entrar.",
    weak_password: "Escolha uma senha mais forte.",
    email_address_not_authorized: "O envio de e-mail ainda não está liberado para este endereço.",
    over_email_send_rate_limit: "Limite de e-mails atingido. Tente mais tarde."
  };
  if (!configurado) return erro.message;
  return textos[erro.codigo] || "Não foi possível concluir. Tente novamente.";
}

// Depois de entrar, volta para o carro que o cliente queria comprar
function voltar() {
  location.href = "index.html" + (carro ? "?carro=" + encodeURIComponent(carro) : "");
}

$("form-cadastro").addEventListener("submit", async (e) => {
  e.preventDefault();
  const nome = $("c-nome").value.trim();
  const email = $("c-email").value.trim().toLowerCase();
  const telefone = $("c-telefone").value.replace(/\D/g, "");
  if (nome.length < 3) return ($("aviso").textContent = "Digite seu nome completo.");
  if (!/^\d{10,11}$/.test(telefone)) return ($("aviso").textContent = "Digite o telefone com DDD.");
  const botao = e.submitter;
  botao.disabled = true;
  $("aviso").textContent = "Enviando...";
  try {
    if (await Conta.cadastrar(email, $("c-senha").value, { nome, telefone })) return voltar();
    aba(false);
    $("aviso").textContent = "Cadastro recebido! Verifique seu e-mail para confirmar e depois entre. Se já tinha conta, use sua senha.";
  } catch (erro) {
    $("aviso").textContent = mensagem(erro);
  } finally {
    botao.disabled = false;
  }
});

$("form-entrar").addEventListener("submit", async (e) => {
  e.preventDefault();
  const botao = e.submitter;
  botao.disabled = true;
  $("aviso").textContent = "Entrando...";
  try {
    await Conta.entrar($("e-email").value.trim().toLowerCase(), $("e-senha").value);
    voltar();
  } catch (erro) {
    $("aviso").textContent = mensagem(erro);
  } finally {
    botao.disabled = false;
  }
});

// Remove da barra de endereço os dados do link de confirmação de e-mail
if (location.hash) {
  const falhou = location.hash.includes("error");
  history.replaceState(null, "", location.pathname + location.search);
  $("aviso").textContent = falhou ? "O link é inválido ou expirou." : "Link recebido. Entre com seu e-mail e senha.";
}
