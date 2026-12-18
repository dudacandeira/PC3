import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button, Card, Input, Popconfirm, Radio, Space, Table, message } from "antd";
import { DeleteOutlined, EditOutlined, EyeOutlined } from "@ant-design/icons";

import PFDAOLocal from "../../objetos/dao/PFDAOLocal.mjs";
import PJDAOLocal from "../../objetos/dao/PJDAOLocal.mjs";
import { mascaraCNPJ, mascaraCPF, semAcento } from "../../utils/mascaras.js";

export default function ListaPessoas() {
  const navigate = useNavigate();
  const location = useLocation();

  const [tipo, setTipo] = useState(location.state?.tipo === "pj" ? "pj" : "pf");
  const [filtro, setFiltro] = useState("");
  const [registros, setRegistros] = useState([]);

  const dao = useMemo(() => (tipo === "pj" ? new PJDAOLocal() : new PFDAOLocal()), [tipo]);

  const carregar = () => setRegistros(dao.listar());

  useEffect(() => {
    carregar();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dao]);

  // filter(): devolve um NOVO array com todos os que atendem à condição
  const filtrados = registros.filter((p) => semAcento(p.nome).includes(semAcento(filtro.trim())));

  function excluir(id) {
    dao.excluir(id);
    message.success("Registro excluído.");
    carregar();
  }

  const colunas = [
    { title: "Nome", dataIndex: "nome", key: "nome", sorter: (a, b) => a.nome.localeCompare(b.nome) },
    { title: "E-mail", dataIndex: "email", key: "email", responsive: ["md"] },
    // coluna dinâmica: CPF ou CNPJ
    tipo === "pf"
      ? { title: "CPF", dataIndex: "cpf", key: "doc", render: mascaraCPF }
      : { title: "CNPJ", dataIndex: "cnpj", key: "doc", render: mascaraCNPJ },
    // Desafio extra: coluna dinâmica com o novo atributo específico
    tipo === "pf"
      ? { title: "Profissão", dataIndex: "profissao", key: "extra", responsive: ["sm"], render: (v) => v ?? "-" }
      : { title: "Nome fantasia", dataIndex: "nomeFantasia", key: "extra", responsive: ["sm"], render: (v) => v ?? "-" },
    {
      title: "Ações",
      key: "acoes",
      fixed: "right",
      render: (_, r) => (
        <Space wrap>
          <Button size="small" icon={<EyeOutlined />} onClick={() => navigate(`/visualizar/${tipo}/${r.id}`)}>
            Visualizar
          </Button>
          <Button size="small" icon={<EditOutlined />} onClick={() => navigate(`/editar/${tipo}/${r.id}`)}>
            Editar
          </Button>
          <Popconfirm
            title="Excluir registro"
            description={`Deseja realmente excluir "${r.nome}"?`}
            okText="Excluir"
            cancelText="Cancelar"
            okButtonProps={{ danger: true }}
            onConfirm={() => excluir(r.id)}
          >
            <Button size="small" danger icon={<DeleteOutlined />}>
              Excluir
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <Card title="Pessoas cadastradas">
      <Space wrap style={{ marginBottom: 16 }}>
        <Radio.Group
          value={tipo}
          onChange={(e) => {
            setTipo(e.target.value);
            setFiltro("");
          }}
          optionType="button"
          buttonStyle="solid"
          options={[
            { label: "Pessoa Física", value: "pf" },
            { label: "Pessoa Jurídica", value: "pj" },
          ]}
        />
        <Input.Search
          allowClear
          placeholder={tipo === "pf" ? "Filtrar por nome da pessoa" : "Filtrar por nome da empresa"}
          value={filtro}
          onChange={(e) => setFiltro(e.target.value)}
          style={{ minWidth: 240 }}
        />
      </Space>

      <Table
        rowKey="id"
        columns={colunas}
        dataSource={filtrados}
        pagination={{ pageSize: 5, showSizeChanger: false }}
        scroll={{ x: "max-content" }}
        locale={{ emptyText: "Nenhum registro encontrado" }}
      />
    </Card>
  );
}
