export default class Pessoa {
  #id;
  #nome;
  #email;
  #endereco;
  #telefones;

  constructor(nome = "", email = "", endereco = null, telefones = [], id = null) {
    this.#id = id;
    this.setNome(nome);
    this.setEmail(email);
    this.setEndereco(endereco);
    this.setTelefones(telefones);
  }

  getId() { return this.#id; }
  setId(id) {
    if (id === null || id === undefined || String(id).trim() === "") return false;
    this.#id = String(id);
    return true;
  }

  getNome() { return this.#nome; }
  setNome(nome) {
    if (typeof nome !== "string" || nome.trim().length < 2) return false;
    this.#nome = nome.trim();
    return true;
  }

  getEmail() { return this.#email; }
  setEmail(email) {
    if (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return false;
    this.#email = email.trim();
    return true;
  }

  getEndereco() { return this.#endereco; }
  setEndereco(endereco) {
    if (endereco !== null && typeof endereco !== "object") return false;
    this.#endereco = endereco;
    return true;
  }

  getTelefones() { return [...this.#telefones]; }
  setTelefones(telefones) {
    if (!Array.isArray(telefones)) return false;
    this.#telefones = [...telefones];
    return true;
  }

  adicionarTelefone(telefone) {
    if (!telefone || typeof telefone !== "object") return false;
    this.#telefones.push(telefone);
    return true;
  }

  removerTelefone(indice) {
    if (!Number.isInteger(indice) || indice < 0 || indice >= this.#telefones.length) return false;
    this.#telefones.splice(indice, 1);
    return true;
  }
}
