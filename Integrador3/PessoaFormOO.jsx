import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button, Card, Divider, Form, Input, Radio, Space, message } from "antd";
import dayjs from "dayjs";

import PFForm from "./PFForm.jsx";
import PJForm from "./PJForm.jsx";
import EnderecoFormEX from "./EnderecoFormEX.jsx";
import TelefoneListOO from "./TelefoneListOO.jsx";

import Endereco from "../../objetos/pessoas/Endereco.mjs";
import Telefone from "../../objetos/pessoas/Telefone.mjs";
import Titulo from "../../objetos/pessoas/Titulo.mjs";
import IE from "../../objetos/pessoas/IE.mjs";
import PF from "../../objetos/pessoas/PF.mjs";
import PJ from "../../objetos/pessoas/PJ.mjs";
import PFDAOLocal from "../../objetos/dao/PFDAOLocal.mjs";
import PJDAOLocal from "../../objetos/dao/PJDAOLocal.mjs";
import { mascaraCEP, mascaraCNPJ, mascaraCPF, mascaraTelefone } from "../../utils/mascaras.js";

const FORMATO_DATA = "YYYY-MM-DD";
const daoDoTipo = (tipo) => (tipo === "pj" ? new PJDAOLocal() : new PFDAOLocal());

// Garante que um setter do domínio aceitou o valor.
function exigir(ok, mensagem) {
  if (!ok) throw new Error(mensagem);
}

// Converte o registro salvo (objeto simples) em valores para o formulário.
function registroParaFormulario(r, tipo) {
  const comuns = {
    tipo,
    nome: r.nome,
    email: r.email,
    endereco: { ...r.endereco, cep: mascaraCEP(r.endereco?.cep) },
    telefones: r.telefones?.length
      ? r.telefones.map((t) => ({ ddd: t.ddd, numero: mascaraTelefone(t.numero) }))
      : [{}],
  };

  if (tipo === "pj") {
    return {
      ...comuns,
      cnpj: mascaraCNPJ(r.cnpj),
      razaoSocial: r.razaoSocial,
      nomeFantasia: r.nomeFantasia,
      dataAbertura: r.dataAbertura ? dayjs(r.dataAbertura) : undefined,
      ie: { numero: r.ie?.numero, uf: r.ie?.uf },
    };
  }
  return {
    ...comuns,
    cpf: mascaraCPF(r.cpf),
    profissao: r.profissao,
    dataNascimento: r.dataNascimento ? dayjs(r.dataNascimento) : undefined,
    titulo: { numero: r.titulo?.numero, zona: r.titulo?.zona, secao: r.titulo?.secao },
  };
}

export default function PessoaFormOO() {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const { tipo: tipoParam, id } = useParams();
  const [salvando, setSalvando] = useState(false);

  const modoEdicao = Boolean(id); // /editar/:tipo/:id  -> true | /cadastrar -> false
  const tipoSelecionado = Form.useWatch("tipo", form) ?? "pf";

  // Carrega os dados no modo edição (ou limpa o formulário no cadastro)
  useEffect(() => {
    form.resetFields();
    if (!modoEdicao) return;

    const tipo = tipoParam?.toLowerCase() === "pj" ? "pj" : "pf";
    const registro = daoDoTipo(tipo)
      .listar()
      .find((p) => String(p.id) === String(id));

    if (!registro) {
      message.error("Registro não encontrado.");
      navigate("/listar");
      return;
    }
    form.setFieldsValue(registroParaFormulario(registro, tipo));
  }, [id, tipoParam, modoEdicao, form, navigate]);

  function onFinish(values) {
    setSalvando(true);
    try {
      const e = values.endereco ?? {};
      const endereco = new Endereco(
        e.cep ?? "", e.logradouro ?? "", e.numero ?? "", e.complemento ?? "",
        e.bairro ?? "", e.cidade ?? "", e.uf ?? "", e.regiao ?? ""
      );
      const telefones = (values.telefones ?? [])
        .filter((t) => t?.ddd && t?.numero)
        .map((t) => new Telefone(t.ddd, t.numero));

      const tipo = values.tipo;
      let pessoa;

      if (tipo === "pj") {
        const ie = new IE(values.ie?.numero ?? "", values.ie?.uf ?? "");
        pessoa = new PJ(
          values.nome, values.email, values.cnpj, endereco, telefones,
          values.razaoSocial, ie, values.nomeFantasia
        );
        // novo atributo de PJ
        exigir(
          pessoa.setDataAbertura(values.dataAbertura ? values.dataAbertura.format(FORMATO_DATA) : ""),
          "Data de abertura inválida."
        );
        exigir(pessoa.getCnpj() !== undefined, "CNPJ inválido.");
        exigir(pessoa.getNomeFantasia() !== undefined, "Nome fantasia inválido.");
      } else {
        const titulo = new Titulo(values.titulo?.numero ?? "", values.titulo?.zona ?? "", values.titulo?.secao ?? "");
        pessoa = new PF(values.nome, values.email, values.cpf, endereco, telefones, titulo, values.profissao);
        // novo atributo de PF (DatePicker devolve dayjs -> converter para string)
        exigir(
          pessoa.setDataNascimento(values.dataNascimento ? values.dataNascimento.format(FORMATO_DATA) : ""),
          "Data de nascimento inválida."
        );
        exigir(pessoa.getCpf() !== undefined, "CPF inválido.");
        exigir(pessoa.getProfissao() !== undefined, "Profissão inválida.");
      }
      exigir(pessoa.getNome() !== undefined, "Nome inválido.");
      exigir(pessoa.getEmail() !== undefined, "E-mail inválido.");

      const dao = daoDoTipo(tipo);
      if (modoEdicao) {
        pessoa.setId(id);
        exigir(dao.atualizar(id, pessoa), "Registro não encontrado para atualização.");
        message.success("Cadastro atualizado com sucesso!");
      } else {
        dao.salvar(pessoa);
        message.success("Cadastro salvo com sucesso!");
      }
      navigate("/listar", { state: { tipo } });
    } catch (erro) {
      message.error(erro.message || "Erro ao salvar.");
    } finally {
      setSalvando(false);
    }
  }

  const ehPJ = tipoSelecionado === "pj";

  return (
    <Card title={modoEdicao ? "Editar pessoa" : "Cadastrar pessoa"}>
      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        initialValues={{ tipo: "pf", telefones: [{}] }}
        scrollToFirstError
      >
        <Form.Item label="Tipo de pessoa" name="tipo">
          <Radio.Group disabled={modoEdicao} optionType="button" buttonStyle="solid">
            <Radio.Button value="pf">Pessoa Física</Radio.Button>
            <Radio.Button value="pj">Pessoa Jurídica</Radio.Button>
          </Radio.Group>
        </Form.Item>

        <Form.Item
          label={ehPJ ? "Nome (identificação / contato)" : "Nome completo"}
          name="nome"
          rules={[{ required: true, whitespace: true, min: 2, message: "Informe o nome (mín. 2 caracteres)" }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          label="E-mail"
          name="email"
          rules={[
            { required: true, message: "Informe o e-mail" },
            { type: "email", message: "E-mail inválido" },
          ]}
        >
          <Input />
        </Form.Item>

        <Divider titlePlacement="start">{ehPJ ? "Dados da empresa" : "Dados pessoais"}</Divider>
        {ehPJ ? <PJForm /> : <PFForm />}

        <Divider titlePlacement="start">Endereço</Divider>
        <EnderecoFormEX />

        <Divider titlePlacement="start">Telefones</Divider>
        <TelefoneListOO />

        <Space>
          <Button type="primary" htmlType="submit" loading={salvando}>
            {modoEdicao ? "Salvar alterações" : "Cadastrar"}
          </Button>
          <Button onClick={() => (modoEdicao ? navigate("/listar") : form.resetFields())}>
            {modoEdicao ? "Cancelar" : "Limpar"}
          </Button>
        </Space>
      </Form>
    </Card>
  );
}
