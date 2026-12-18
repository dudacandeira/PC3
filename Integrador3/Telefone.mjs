export default class Telefone {
  #ddd; #numero;

  constructor(ddd = "", numero = "") {
    this.setDdd(ddd);
    this.setNumero(numero);
  }

  getDdd() { return this.#ddd; }
  setDdd(v) {
    const n = String(v).replace(/\D/g, "");
    if (n.length !== 2) return false;
    this.#ddd = n;
    return true;
  }

  getNumero() { return this.#numero; }
  setNumero(v) {
    const n = String(v).replace(/\D/g, "");
    if (![8, 9].includes(n.length)) return false;
    this.#numero = n;
    return true;
  }
}
