import { Form, Input, DatePicker, Select, Row, Col } from "antd";
import dayjs from "dayjs";
import { mascaraCNPJ, validarCNPJ, UFS } from "../../utils/mascaras.js";

export default function PJForm() {
  return (
    <>
      <Row gutter={16}>
        <Col xs={24} md={8}>
          <Form.Item
            label="CNPJ"
            name="cnpj"
            normalize={mascaraCNPJ}
            rules={[
              { required: true, message: "Informe o CNPJ" },
              {
                validator: (_, v) =>
                  !v || validarCNPJ(v) ? Promise.resolve() : Promise.reject(new Error("CNPJ inválido")),
              },
            ]}
          >
            <Input placeholder="00.000.000/0000-00" maxLength={18} />
          </Form.Item>
        </Col>

        {/* Novos atributos de PJ */}
        <Col xs={24} md={16}>
          <Form.Item label="Razão social" name="razaoSocial" rules={[{ required: true, whitespace: true, min: 2, message: "Informe a razão social" }]}>
            <Input />
          </Form.Item>
        </Col>
        <Col xs={24} md={16}>
          <Form.Item label="Nome fantasia" name="nomeFantasia" rules={[{ required: true, whitespace: true, message: "Informe o nome fantasia" }]}>
            <Input />
          </Form.Item>
        </Col>
        <Col xs={24} md={8}>
          <Form.Item label="Data de abertura" name="dataAbertura" rules={[{ required: true, message: "Informe a data de abertura" }]}>
            <DatePicker
              style={{ width: "100%" }}
              format="DD/MM/YYYY"
              placeholder="DD/MM/AAAA"
              disabledDate={(d) => d && d.isAfter(dayjs(), "day")}
            />
          </Form.Item>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col xs={24} md={16}>
          <Form.Item label="Inscrição Estadual (IE)" name={["ie", "numero"]} rules={[{ required: true, whitespace: true, min: 2, message: "Informe a IE" }]}>
            <Input />
          </Form.Item>
        </Col>
        <Col xs={24} md={8}>
          <Form.Item label="UF da IE" name={["ie", "uf"]} rules={[{ required: true, message: "Selecione a UF" }]}>
            <Select
              placeholder="UF"
              showSearch
              options={UFS.map((uf) => ({ value: uf, label: uf }))}
            />
          </Form.Item>
        </Col>
      </Row>
    </>
  );
}
