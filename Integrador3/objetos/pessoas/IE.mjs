export default class IE {
  #numero; #uf;

  constructor(numero = "", uf = "") {
    this.setNumero(numero);
    this.setUf(uf);
  }

  getNumero() { return this.#numero; }
  setNumero(v) {
    if (typeof v !== "string" || v.trim().length < 2) return false;
    this.#numero = v.trim();
    return true;
  }

  getUf() { return this.#uf; }
  setUf(v) {
    if (typeof v !== "string" || v.trim().length !== 2) return false;
    this.#uf = v.trim().toUpperCase();
    return true;
  }
}
