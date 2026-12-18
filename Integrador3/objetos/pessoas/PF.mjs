import Pessoa from "./Pessoa.mjs";

export default class PF extends Pessoa {
  #cpf;
  #titulo;
  #profissao;
  #dataNascimento = ""; // novo atributo (formato "YYYY-MM-DD")

  constructor(nome = "", email = "", cpf = "", endereco = null, telefones = [], titulo = null, profissao = "", id = null, dataNascimento = "") {
    super(nome, email, endereco, telefones, id);
    this.setCpf(cpf);
    this.setTitulo(titulo);
    this.setProfissao(profissao);
    this.setDataNascimento(dataNascimento);
  }

  getCpf() { return this.#cpf; }
  setCpf(cpf) {
    if (typeof cpf !== "string") return false;
    const numeros = cpf.replace(/\D/g, "");
    if (numeros.length !== 11) return false;
    this.#cpf = numeros;
    return true;
  }

  getTitulo() { return this.#titulo; }
  setTitulo(titulo) {
    if (titulo !== null && typeof titulo !== "object") return false;
    this.#titulo = titulo;
    return true;
  }

  getProfissao() { return this.#profissao; }
  setProfissao(profissao) {
    if (typeof profissao !== "string" || profissao.trim().length === 0) return false;
    this.#profissao = profissao.trim();
    return true;
  }

  getDataNascimento() { return this.#dataNascimento; }
  setDataNascimento(valor) {
    if (typeof valor !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(valor)) return false;
    const [a, m, d] = valor.split("-").map(Number);
    const data = new Date(a, m - 1, d);
    // rejeita datas inexistentes (ex.: 2020-02-31) e datas futuras
    if (data.getFullYear() !== a || data.getMonth() !== m - 1 || data.getDate() !== d) return false;
    if (data > new Date()) return false;
    this.#dataNascimento = valor;
    return true;
  }
}
