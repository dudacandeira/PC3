import { Form, Input, Button, Row, Col } from "antd";
import { PlusOutlined, MinusCircleOutlined } from "@ant-design/icons";
import { mascaraDDD, mascaraTelefone, apenasDigitos } from "../../utils/mascaras.js";

export default function TelefoneListOO() {
  return (
    <Form.List name="telefones">
      {(campos, { add, remove }) => (
        <>
          {campos.map(({ key, name, ...resto }) => (
            <Row gutter={12} key={key} align="top">
              <Col xs={7} md={4}>
                <Form.Item
                  {...resto}
                  label={name === 0 ? "DDD" : undefined}
                  name={[name, "ddd"]}
                  normalize={mascaraDDD}
                  rules={[
                    { required: true, message: "DDD" },
                    { len: 2, message: "2 dígitos" },
                  ]}
                >
                  <Input placeholder="62" maxLength={2} />
                </Form.Item>
              </Col>
              <Col xs={13} md={8}>
                <Form.Item
                  {...resto}
                  label={name === 0 ? "Número" : undefined}
                  name={[name, "numero"]}
                  normalize={mascaraTelefone}
                  rules={[
                    { required: true, message: "Informe o número" },
                    {
                      validator: (_, v) =>
                        !v || [8, 9].includes(apenasDigitos(v).length)
                          ? Promise.resolve()
                          : Promise.reject(new Error("8 ou 9 dígitos")),
                    },
                  ]}
                >
                  <Input placeholder="99999-9999" maxLength={10} />
                </Form.Item>
              </Col>
              <Col xs={4} md={2}>
                <Form.Item label={name === 0 ? " " : undefined}>
                  <Button
                    type="text"
                    danger
                    icon={<MinusCircleOutlined />}
                    onClick={() => remove(name)}
                    aria-label="Remover telefone"
                  />
                </Form.Item>
              </Col>
            </Row>
          ))}
          <Form.Item>
            <Button type="dashed" icon={<PlusOutlined />} onClick={() => add()}>
              Adicionar telefone
            </Button>
          </Form.Item>
        </>
      )}
    </Form.List>
  );
}
