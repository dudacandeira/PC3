const CHAVE = "pessoasFisicas";

export default class PFDAOLocal {
  listar() {
    try {
      const dados = JSON.parse(localStorage.getItem(CHAVE));
      return Array.isArray(dados) ? dados : [];
    } catch {
      return [];
    }
  }

  gerarId() {
    const sufixo = Math.random().toString(36).slice(2, 8);
    return `${Date.now().toString(36)}${sufixo}`;
  }

  // Converte o objeto de domínio (campos privados + getters) em objeto simples serializável.
  toPlain(pf) {
    const endereco = pf.getEndereco();
    const titulo = pf.getTitulo();
    return {
      id: pf.getId(),
      nome: pf.getNome(),
      email: pf.getEmail(),
      cpf: pf.getCpf(),
      profissao: pf.getProfissao(),
      dataNascimento: pf.getDataNascimento(), // novo atributo
      endereco: endereco
        ? {
            cep: endereco.getCep(),
            logradouro: endereco.getLogradouro(),
            numero: endereco.getNumero(),
            complemento: endereco.getComplemento(),
            bairro: endereco.getBairro(),
            cidade: endereco.getCidade(),
            uf: endereco.getUf(),
            regiao: endereco.getRegiao(),
          }
        : null,
      telefones: pf.getTelefones().map((t) => ({ ddd: t.getDdd(), numero: t.getNumero() })),
      titulo: titulo
        ? { numero: titulo.getNumero(), zona: titulo.getZona(), secao: titulo.getSecao() }
        : null,
    };
  }

  #gravar(lista) {
    localStorage.setItem(CHAVE, JSON.stringify(lista));
  }

  salvar(pf) {
    const lista = this.listar();
    const id = this.gerarId();
    pf.setId(id);
    lista.push(this.toPlain(pf));
    this.#gravar(lista);
    return id;
  }

  atualizar(id, novoPF) {
    const lista = this.listar();
    const indice = lista.findIndex((p) => String(p.id) === String(id));
    if (indice === -1) return false;
    novoPF.setId(id);
    lista[indice] = this.toPlain(novoPF);
    this.#gravar(lista);
    return true;
  }

  excluir(id) {
    const lista = this.listar();
    const nova = lista.filter((p) => String(p.id) !== String(id));
    this.#gravar(nova);
    return nova.length !== lista.length;
  }
}
