// Comunicação com o Supabase: login (Auth) e banco de dados (Data API)
const configurado = SUPABASE_URL.startsWith("https://") && SUPABASE_KEY.startsWith("sb_publishable_");
const URL_BASE = SUPABASE_URL.replace(/\/+$/, "");

async function api(caminho, { metodo = "GET", corpo, token } = {}) {
  if (!configurado) throw new Error("Supabase não configurado: preencha o arquivo config.js.");
  const headers = { apikey: SUPABASE_KEY };
  if (corpo) headers["Content-Type"] = "application/json";
  if (token) headers.Authorization = "Bearer " + token; // só o token do cliente logado
  const resposta = await fetch(URL_BASE + caminho, {
    method: metodo, headers, body: corpo ? JSON.stringify(corpo) : undefined,
    signal: AbortSignal.timeout(10000)
  });
  const texto = await resposta.text();
  const dados = texto ? JSON.parse(texto) : null;
  if (!resposta.ok) {
    const erro = new Error(dados?.msg || dados?.message || dados?.error_description || "Erro " + resposta.status);
    erro.status = resposta.status;
    erro.codigo = dados?.error_code || dados?.code;
    throw erro;
  }
  return dados;
}

const Conta = {
  sessao() {
    try { return JSON.parse(localStorage.getItem("ps_supabase")); } catch { return null; }
  },
  salvar(d) {
    localStorage.setItem("ps_supabase", JSON.stringify({
      access_token: d.access_token,
      refresh_token: d.refresh_token,
      expira: Date.now() + d.expires_in * 1000,
      nome: d.user?.user_metadata?.nome || d.user?.email || "Cliente"
    }));
  },
  limpar() { try { localStorage.removeItem("ps_supabase"); } catch {} },
  atual() { return this.sessao(); },
  async entrar(email, password) {
    this.salvar(await api("/auth/v1/token?grant_type=password", { metodo: "POST", corpo: { email, password } }));
  },
  // Retorna true se já entrou; false se precisa confirmar o e-mail
  async cadastrar(email, password, data) {
    const volta = location.protocol.startsWith("http")
      ? "?redirect_to=" + encodeURIComponent(new URL("login.html", location.href).href) : "";
    const resposta = await api("/auth/v1/signup" + volta, { metodo: "POST", corpo: { email, password, data } });
    if (!resposta.access_token) return false;
    this.salvar(resposta);
    return true;
  },
  // Confere no servidor se a sessão ainda vale e renova quando necessário
  async validar() {
    const s = this.sessao();
    if (!s || !configurado) return;
    try {
      if (Date.now() > s.expira - 60000) {
        this.salvar(await api("/auth/v1/token?grant_type=refresh_token",
          { metodo: "POST", corpo: { refresh_token: s.refresh_token } }));
      } else {
        await api("/auth/v1/user", { token: s.access_token });
      }
    } catch (erro) {
      if ([400, 401, 403].includes(erro.status)) this.limpar();
    }
  },
  async sair() {
    const s = this.sessao();
    this.limpar();
    if (s) try { await api("/auth/v1/logout?scope=local", { metodo: "POST", token: s.access_token }); } catch {}
  }
};

// Apaga os cadastros da antiga versão de demonstração
try { localStorage.removeItem("ps_clientes"); localStorage.removeItem("ps_sessao"); } catch {}
