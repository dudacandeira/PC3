import { useState } from "react";
import { Form, Input, Row, Col, Spin, message } from "antd";
import { apenasDigitos, mascaraCEP, regiaoPorUF } from "../../utils/mascaras.js";

export default function EnderecoFormEX() {
  const form = Form.useFormInstance();
  const [carregando, setCarregando] = useState(false);

  async function buscarCep(cepDigitado) {
    const cep = apenasDigitos(cepDigitado);
    if (cep.length !== 8) return;

    setCarregando(true);
    try {
      const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
      if (!resposta.ok) throw new Error("Falha na consulta");
      const dados = await resposta.json();

      if (dados.erro) {
        message.warning("CEP não encontrado. Preencha o endereço manualmente.");
        return;
      }

      form.setFieldsValue({
        endereco: {
          logradouro: dados.logradouro,
          bairro: dados.bairro,
          cidade: dados.localidade,
          uf: dados.uf,
          regiao: regiaoPorUF(dados.uf),
        },
      });
      // revalida campos preenchidos automaticamente
      form.validateFields([
        ["endereco", "logradouro"],
        ["endereco", "bairro"],
        ["endereco", "cidade"],
        ["endereco", "uf"],
      ]).catch(() => {});
    } catch {
      message.error("Não foi possível consultar o ViaCEP. Preencha manualmente.");
    } finally {
      setCarregando(false);
    }
  }

  return (
    <Spin spinning={carregando}>
      <Row gutter={16}>
        <Col xs={24} md={8}>
          <Form.Item
            label="CEP"
            name={["endereco", "cep"]}
            normalize={mascaraCEP}
            rules={[
              { required: true, message: "Informe o CEP" },
              { pattern: /^\d{5}-\d{3}$/, message: "CEP inválido (00000-000)" },
            ]}
          >
            <Input
              placeholder="00000-000"
              maxLength={9}
              onChange={(e) => buscarCep(e.target.value)}
            />
          </Form.Item>
        </Col>
        <Col xs={24} md={16}>
          <Form.Item label="Logradouro" name={["endereco", "logradouro"]} rules={[{ required: true, message: "Informe o logradouro" }]}>
            <Input />
          </Form.Item>
        </Col>
        <Col xs={24} md={6}>
          <Form.Item label="Número" name={["endereco", "numero"]} rules={[{ required: true, message: "Informe o número" }]}>
            <Input />
          </Form.Item>
        </Col>
        <Col xs={24} md={18}>
          <Form.Item label="Complemento" name={["endereco", "complemento"]}>
            <Input />
          </Form.Item>
        </Col>
        <Col xs={24} md={8}>
          <Form.Item label="Bairro" name={["endereco", "bairro"]} rules={[{ required: true, message: "Informe o bairro" }]}>
            <Input />
          </Form.Item>
        </Col>
        <Col xs={24} md={8}>
          <Form.Item label="Cidade" name={["endereco", "cidade"]} rules={[{ required: true, message: "Informe a cidade" }]}>
            <Input />
          </Form.Item>
        </Col>
        <Col xs={12} md={3}>
          <Form.Item
            label="UF"
            name={["endereco", "uf"]}
            normalize={(v) => String(v ?? "").toUpperCase().slice(0, 2)}
            rules={[
              { required: true, message: "UF" },
              { len: 2, message: "2 letras" },
            ]}
          >
            <Input
              maxLength={2}
              onChange={(e) =>
                form.setFieldValue(["endereco", "regiao"], regiaoPorUF(e.target.value))
              }
            />
          </Form.Item>
        </Col>
        <Col xs={12} md={5}>
          <Form.Item label="Região" name={["endereco", "regiao"]}>
            <Input readOnly placeholder="Automática" />
          </Form.Item>
        </Col>
      </Row>
    </Spin>
  );
}
