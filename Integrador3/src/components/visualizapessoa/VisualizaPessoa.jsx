import { useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button, Card, Descriptions, Result, Space, Typography } from "antd";
import { ArrowLeftOutlined, EditOutlined } from "@ant-design/icons";
import dayjs from "dayjs";

import PFDAOLocal from "../../objetos/dao/PFDAOLocal.mjs";
import PJDAOLocal from "../../objetos/dao/PJDAOLocal.mjs";
import { mascaraCEP, mascaraCNPJ, mascaraCPF, mascaraTelefone } from "../../utils/mascaras.js";

const formatarData = (v) => (v ? dayjs(v).format("DD/MM/YYYY") : "-");

export default function VisualizaPessoa() {
  const { tipo: tipoParam, id } = useParams();
  const navigate = useNavigate();
  const tipo = tipoParam?.toLowerCase() === "pj" ? "pj" : "pf";

  // find(): devolve o PRIMEIRO elemento que atende à condição (ou undefined)
  const pessoa = useMemo(() => {
    const dao = tipo === "pj" ? new PJDAOLocal() : new PFDAOLocal();
    return dao.listar().find((p) => String(p.id) === String(id));
  }, [tipo, id]);

  if (!pessoa) {
    return (
      <Result
        status="404"
        title="Registro não encontrado"
        extra={
          <Button type="primary" onClick={() => navigate("/listar")}>
            Voltar à listagem
          </Button>
        }
      />
    );
  }

  const e = pessoa.endereco;
  const enderecoCompleto = e
    ? `${e.logradouro ?? ""}, ${e.numero ?? "s/n"}${e.complemento ? ` - ${e.complemento}` : ""} - ${e.bairro ?? ""}, ${e.cidade ?? ""}/${e.uf ?? ""} - CEP ${mascaraCEP(e.cep)}${e.regiao ? ` (Região ${e.regiao})` : ""}`
    : "-";

  return (
    <Card
      title={`${tipo === "pf" ? "Pessoa Física" : "Pessoa Jurídica"} — ${pessoa.nome}`}
      extra={
        <Space wrap>
          <Button icon={<EditOutlined />} type="primary" onClick={() => navigate(`/editar/${tipo}/${pessoa.id}`)}>
            Editar
          </Button>
          <Button icon={<ArrowLeftOutlined />} onClick={() => navigate("/listar", { state: { tipo } })}>
            Voltar
          </Button>
        </Space>
      }
    >
      <Descriptions title="Dados gerais" bordered size="small" column={{ xs: 1, sm: 1, md: 2 }}>
        <Descriptions.Item label="Nome">{pessoa.nome}</Descriptions.Item>
        <Descriptions.Item label="E-mail">{pessoa.email}</Descriptions.Item>

        {tipo === "pf" ? (
          <>
            <Descriptions.Item label="CPF">{mascaraCPF(pessoa.cpf)}</Descriptions.Item>
            <Descriptions.Item label="Data de nascimento">{formatarData(pessoa.dataNascimento)}</Descriptions.Item>
            <Descriptions.Item label="Profissão">{pessoa.profissao ?? "-"}</Descriptions.Item>
          </>
        ) : (
          <>
            <Descriptions.Item label="CNPJ">{mascaraCNPJ(pessoa.cnpj)}</Descriptions.Item>
            <Descriptions.Item label="Razão social">{pessoa.razaoSocial ?? "-"}</Descriptions.Item>
            <Descriptions.Item label="Nome fantasia">{pessoa.nomeFantasia ?? "-"}</Descriptions.Item>
            <Descriptions.Item label="Data de abertura">{formatarData(pessoa.dataAbertura)}</Descriptions.Item>
          </>
        )}
      </Descriptions>

      <Descriptions title="Endereço" bordered size="small" column={1} style={{ marginTop: 24 }}>
        <Descriptions.Item label="Endereço completo">{enderecoCompleto}</Descriptions.Item>
      </Descriptions>

      <Descriptions
        title={tipo === "pf" ? "Título de eleitor" : "Inscrição Estadual"}
        bordered
        size="small"
        column={{ xs: 1, sm: 1, md: 3 }}
        style={{ marginTop: 24 }}
      >
        {tipo === "pf" ? (
          <>
            <Descriptions.Item label="Número">{pessoa.titulo?.numero ?? "-"}</Descriptions.Item>
            <Descriptions.Item label="Zona">{pessoa.titulo?.zona ?? "-"}</Descriptions.Item>
            <Descriptions.Item label="Seção">{pessoa.titulo?.secao ?? "-"}</Descriptions.Item>
          </>
        ) : (
          <>
            <Descriptions.Item label="Número">{pessoa.ie?.numero ?? "-"}</Descriptions.Item>
            <Descriptions.Item label="UF">{pessoa.ie?.uf ?? "-"}</Descriptions.Item>
          </>
        )}
      </Descriptions>

      <Typography.Title level={5} style={{ marginTop: 24 }}>
        Telefones
      </Typography.Title>
      {pessoa.telefones?.length ? (
        <Descriptions bordered size="small" column={1}>
          {pessoa.telefones.map((t, i) => (
            <Descriptions.Item key={i} label={`Telefone ${i + 1}`}>
              ({t.ddd}) {mascaraTelefone(t.numero)}
            </Descriptions.Item>
          ))}
        </Descriptions>
      ) : (
        <Typography.Text type="secondary">Nenhum telefone cadastrado.</Typography.Text>
      )}
    </Card>
  );
}
