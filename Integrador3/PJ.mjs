import Pessoa from "./Pessoa.mjs";

export default class PJ extends Pessoa {
  #cnpj;
  #razaoSocial;
  #ie;
  #nomeFantasia;
  #dataAbertura = ""; // novo atributo (formato "YYYY-MM-DD")

  constructor(nome = "", email = "", cnpj = "", endereco = null, telefones = [], razaoSocial = "", ie = null, nomeFantasia = "", id = null, dataAbertura = "") {
    super(nome, email, endereco, telefones, id);
    this.setCnpj(cnpj);
    this.setRazaoSocial(razaoSocial || nome);
    this.setIe(ie);
    this.setNomeFantasia(nomeFantasia);
    this.setDataAbertura(dataAbertura);
  }

  getCnpj() { return this.#cnpj; }
  setCnpj(cnpj) {
    if (typeof cnpj !== "string") return false;
    const numeros = cnpj.replace(/\D/g, "");
    if (numeros.length !== 14) return false;
    this.#cnpj = numeros;
    return true;
  }

  getRazaoSocial() { return this.#razaoSocial; }
  setRazaoSocial(valor) {
    if (typeof valor !== "string" || valor.trim().length < 2) return false;
    this.#razaoSocial = valor.trim();
    return true;
  }

  getIe() { return this.#ie; }
  setIe(ie) {
    if (ie !== null && typeof ie !== "object") return false;
    this.#ie = ie;
    return true;
  }

  getNomeFantasia() { return this.#nomeFantasia; }
  setNomeFantasia(valor) {
    if (typeof valor !== "string" || valor.trim().length === 0) return false;
    this.#nomeFantasia = valor.trim();
    return true;
  }

  getDataAbertura() { return this.#dataAbertura; }
  setDataAbertura(valor) {
    if (typeof valor !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(valor)) return false;
    const [a, m, d] = valor.split("-").map(Number);
    const data = new Date(a, m - 1, d);
    // rejeita datas inexistentes (ex.: 2020-02-31) e datas futuras
    if (data.getFullYear() !== a || data.getMonth() !== m - 1 || data.getDate() !== d) return false;
    if (data > new Date()) return false;
    this.#dataAbertura = valor;
    return true;
  }
}
