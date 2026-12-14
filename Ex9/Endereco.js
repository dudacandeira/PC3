
export class Endereco {
    #cep;
    #logradouro;
    #bairro;
    #cidade;
    #uf;
    #complemento;
    #ddd;
    #ibge;

    constructor() {
        this.#cep = "";
        this.#logradouro = "";
        this.#bairro = "";
        this.#cidade = "";
        this.#uf = "";
        this.#complemento = "";
        this.#ddd = "";
        this.#ibge = "";
    }

    async setCep(cep) {
        try {
            cep = cep.replace(/\D/g, "");

            if (cep.length !== 8) {
                throw new Error("CEP deve conter 8 números.");
            }

            const resposta = await fetch(
                `https://viacep.com.br/ws/${cep}/json/`
            );

            if (!resposta.ok) {
                throw new Error("Erro ao consultar a API ViaCEP.");
            }

            const dados = await resposta.json();

            if (dados.erro) {
                throw new Error("CEP não encontrado.");
            }

            this.#cep = dados.cep;
            this.#logradouro = dados.logradouro;
            this.#bairro = dados.bairro;
            this.#cidade = dados.localidade;
            this.#uf = dados.uf;

            // Novos atributos
            this.#complemento = dados.complemento;
            this.#ddd = dados.ddd;
            this.#ibge = dados.ibge;

        } catch (erro) {
            throw new Error(erro.message);
        }
    }

    getCep() {
        return this.#cep;
    }

    getLogradouro() {
        return this.#logradouro;
    }

    getBairro() {
        return this.#bairro;
    }

    getCidade() {
        return this.#cidade;
    }

    getUf() {
        return this.#uf;
    }

    // Novos getters
    getComplemento() {
        return this.#complemento;
    }

    getDdd() {
        return this.#ddd;
    }

    getIbge() {
        return this.#ibge;
    }

    mostrarEnderecoCompleto() {
        return `${this.#logradouro}, ${this.#bairro}, ${this.#cidade} - ${this.#uf}, CEP: ${this.#cep}`;
    }
}
