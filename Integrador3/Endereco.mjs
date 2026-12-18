export default class Endereco {
  #cep; #logradouro; #numero; #complemento; #bairro; #cidade; #uf; #regiao;

  constructor(cep = "", logradouro = "", numero = "", complemento = "", bairro = "", cidade = "", uf = "", regiao = "") {
    this.setCep(cep);
    this.setLogradouro(logradouro);
    this.setNumero(numero);
    this.setComplemento(complemento);
    this.setBairro(bairro);
    this.setCidade(cidade);
    this.setUf(uf);
    this.setRegiao(regiao);
  }

  getCep() { return this.#cep; }
  setCep(v) { if (typeof v !== "string") return false; this.#cep = v.replace(/\D/g, ""); return true; }
  getLogradouro() { return this.#logradouro; }
  setLogradouro(v) { if (typeof v !== "string") return false; this.#logradouro = v.trim(); return true; }
  getNumero() { return this.#numero; }
  setNumero(v) { if (v === null || v === undefined) return false; this.#numero = String(v).trim(); return true; }
  getComplemento() { return this.#complemento; }
  setComplemento(v) { if (typeof v !== "string") return false; this.#complemento = v.trim(); return true; }
  getBairro() { return this.#bairro; }
  setBairro(v) { if (typeof v !== "string") return false; this.#bairro = v.trim(); return true; }
  getCidade() { return this.#cidade; }
  setCidade(v) { if (typeof v !== "string") return false; this.#cidade = v.trim(); return true; }
  getUf() { return this.#uf; }
  setUf(v) { if (typeof v !== "string" || (v && v.trim().length !== 2)) return false; this.#uf = v.trim().toUpperCase(); return true; }
  getRegiao() { return this.#regiao; }
  setRegiao(v) { if (typeof v !== "string") return false; this.#regiao = v.trim(); return true; }
}
