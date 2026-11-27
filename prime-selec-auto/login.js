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
  try {
    const clientes = Conta.ler("ps_clientes", []);
    if (clientes.some((c) => c.email === email)) return ($("aviso").textContent = "E-mail já cadastrado. Clique em Entrar.");
    const senha = await Conta.resumo(email + ":" + $("c-senha").value);
    Conta.gravar("ps_clientes", [...clientes, { nome, email, telefone, senha }]);
    Conta.gravar("ps_sessao", email);
    voltar();
  } catch {
    $("aviso").textContent = "Não foi possível salvar o cadastro neste navegador.";
  }
});

$("form-entrar").addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = $("e-email").value.trim().toLowerCase();
  try {
    const senha = await Conta.resumo(email + ":" + $("e-senha").value);
    const ok = Conta.ler("ps_clientes", []).some((c) => c.email === email && c.senha === senha);
    if (!ok) return ($("aviso").textContent = "E-mail ou senha incorretos.");
    Conta.gravar("ps_sessao", email);
    voltar();
  } catch {
    $("aviso").textContent = "Não foi possível entrar neste navegador.";
  }
});
