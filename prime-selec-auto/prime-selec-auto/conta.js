// Cadastro de DEMONSTRAÇÃO: os dados ficam somente neste navegador.
// Para uso real é preciso um servidor com login seguro.
const Conta = {
  ler(chave, padrao) {
    try { return JSON.parse(localStorage.getItem(chave)) ?? padrao; } catch { return padrao; }
  },
  gravar(chave, valor) { localStorage.setItem(chave, JSON.stringify(valor)); },
  atual() {
    const email = this.ler("ps_sessao", null);
    return this.ler("ps_clientes", []).find((c) => c.email === email) || null;
  },
  sair() { try { localStorage.removeItem("ps_sessao"); } catch {} },
  async resumo(texto) {
    const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(texto));
    return Array.from(new Uint8Array(bytes), (b) => b.toString(16).padStart(2, "0")).join("");
  }
};
