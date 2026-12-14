
import { Endereco } from "./Endereco.js";

async function main() {
    const endereco = new Endereco();

    try {
        await endereco.setCep("72015565");

        console.log("╰⟢ DADOS DO ENDEREÇO");
        console.log("--------------------------");

        console.log("— ★ CEP:", endereco.getCep());
        console.log("— ★ Logradouro:", endereco.getLogradouro());
        console.log("— ★ Bairro:", endereco.getBairro());
        console.log("— ★ Cidade:", endereco.getCidade());
        console.log("— ★ UF:", endereco.getUf());

        console.log("╰⟢ Complemento:",
            endereco.getComplemento() || "Não informado");

        console.log("— ★ DDD:", endereco.getDdd());
        console.log("— ★ IBGE:", endereco.getIbge());

        console.log("--------------------------");
        console.log("╰⟢ Endereço completo:");
        console.log(endereco.mostrarEnderecoCompleto());

    } catch (erro) {
        console.log("Erro:", erro.message);
    }
}

main();
