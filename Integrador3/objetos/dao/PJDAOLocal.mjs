const CHAVE = "pessoasJuridicas";

export default class PJDAOLocal {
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
  toPlain(pj) {
    const endereco = pj.getEndereco();
    const ie = pj.getIe();
    return {
      id: pj.getId(),
      nome: pj.getNome(),
      email: pj.getEmail(),
      cnpj: pj.getCnpj(),
      razaoSocial: pj.getRazaoSocial(),
      nomeFantasia: pj.getNomeFantasia(),
      dataAbertura: pj.getDataAbertura(), // novo atributo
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
      telefones: pj.getTelefones().map((t) => ({ ddd: t.getDdd(), numero: t.getNumero() })),
      ie: ie ? { numero: ie.getNumero(), uf: ie.getUf() } : null,
    };
  }

  #gravar(lista) {
    localStorage.setItem(CHAVE, JSON.stringify(lista));
  }

  salvar(pj) {
    const lista = this.listar();
    const id = this.gerarId();
    pj.setId(id);
    lista.push(this.toPlain(pj));
    this.#gravar(lista);
    return id;
  }

  atualizar(id, novoPJ) {
    const lista = this.listar();
    const indice = lista.findIndex((p) => String(p.id) === String(id));
    if (indice === -1) return false;
    novoPJ.setId(id);
    lista[indice] = this.toPlain(novoPJ);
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
