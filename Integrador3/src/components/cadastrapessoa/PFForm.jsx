import { Form, Input, DatePicker, Row, Col } from "antd";
import dayjs from "dayjs";
import { apenasDigitos, mascaraCPF, validarCPF } from "../../utils/mascaras.js";

export default function PFForm() {
  return (
    <>
      <Row gutter={16}>
        <Col xs={24} md={8}>
          <Form.Item
            label="CPF"
            name="cpf"
            normalize={mascaraCPF}
            rules={[
              { required: true, message: "Informe o CPF" },
              {
                validator: (_, v) =>
                  !v || validarCPF(v) ? Promise.resolve() : Promise.reject(new Error("CPF inválido")),
              },
            ]}
          >
            <Input placeholder="000.000.000-00" maxLength={14} />
          </Form.Item>
        </Col>

        {/* Novos atributos de PF */}
        <Col xs={24} md={8}>
          <Form.Item
            label="Data de nascimento"
            name="dataNascimento"
            rules={[{ required: true, message: "Informe a data de nascimento" }]}
          >
            <DatePicker
              style={{ width: "100%" }}
              format="DD/MM/YYYY"
              placeholder="DD/MM/AAAA"
              disabledDate={(d) => d && d.isAfter(dayjs(), "day")}
            />
          </Form.Item>
        </Col>
        <Col xs={24} md={8}>
          <Form.Item label="Profissão" name="profissao" rules={[{ required: true, whitespace: true, message: "Informe a profissão" }]}>
            <Input />
          </Form.Item>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col xs={24} md={12}>
          <Form.Item
            label="Título de eleitor"
            name={["titulo", "numero"]}
            normalize={(v) => apenasDigitos(v).slice(0, 12)}
            rules={[
              { required: true, message: "Informe o título" },
              { pattern: /^\d{8,12}$/, message: "De 8 a 12 dígitos" },
            ]}
          >
            <Input placeholder="Somente números" maxLength={12} />
          </Form.Item>
        </Col>
        <Col xs={12} md={6}>
          <Form.Item label="Zona" name={["titulo", "zona"]} rules={[{ required: true, whitespace: true, message: "Zona" }]}>
            <Input />
          </Form.Item>
        </Col>
        <Col xs={12} md={6}>
          <Form.Item label="Seção" name={["titulo", "secao"]} rules={[{ required: true, whitespace: true, message: "Seção" }]}>
            <Input />
          </Form.Item>
        </Col>
      </Row>
    </>
  );
}
