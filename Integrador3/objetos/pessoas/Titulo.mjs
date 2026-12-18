export default class Titulo {
  #numero; #zona; #secao;

  constructor(numero = "", zona = "", secao = "") {
    this.setNumero(numero);
    this.setZona(zona);
    this.setSecao(secao);
  }

  getNumero() { return this.#numero; }
  setNumero(v) { const n = String(v).replace(/\D/g, ""); if (n.length < 8 || n.length > 12) return false; this.#numero = n; return true; }
  getZona() { return this.#zona; }
  setZona(v) { const n = String(v).trim(); if (!n) return false; this.#zona = n; return true; }
  getSecao() { return this.#secao; }
  setSecao(v) { const n = String(v).trim(); if (!n) return false; this.#secao = n; return true; }
}
