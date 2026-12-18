import { useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { Button, Drawer, Grid, Layout, Menu } from "antd";
import { MenuOutlined, TeamOutlined, UnorderedListOutlined, UserAddOutlined } from "@ant-design/icons";

const { Header, Content, Footer } = Layout;

const itens = [
  { key: "/cadastrar", icon: <UserAddOutlined />, label: <Link to="/cadastrar">Cadastrar</Link> },
  { key: "/listar", icon: <UnorderedListOutlined />, label: <Link to="/listar">Listar</Link> },
];

export default function MainLayout() {
  const screens = Grid.useBreakpoint();
  const { pathname } = useLocation();
  const [aberto, setAberto] = useState(false);

  const mobile = screens.md === false;
  const selecionado =
    pathname.startsWith("/listar") || pathname.startsWith("/visualizar") ? "/listar" : "/cadastrar";

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Header
        style={{
          position: "fixed",
          top: 0,
          zIndex: 100,
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
          paddingInline: 16,
        }}
      >
        <div style={{ color: "#fff", fontSize: 18, fontWeight: 600, whiteSpace: "nowrap" }}>
          <TeamOutlined /> Cadastro de Pessoas
        </div>

        {mobile ? (
          <Button type="text" style={{ color: "#fff" }} icon={<MenuOutlined />} onClick={() => setAberto(true)} aria-label="Abrir menu" />
        ) : (
          <Menu
            theme="dark"
            mode="horizontal"
            selectedKeys={[selecionado]}
            items={itens}
            style={{ flex: 1, minWidth: 0, justifyContent: "flex-end" }}
          />
        )}
      </Header>

      <Drawer title="Menu" placement="left" open={aberto && mobile} onClose={() => setAberto(false)}>
        <Menu
          mode="vertical"
          selectedKeys={[selecionado]}
          items={itens}
          style={{ border: "none" }}
          onClick={() => setAberto(false)}
        />
      </Drawer>

      <Content style={{ marginTop: 64, padding: "24px 16px", maxWidth: 1100, width: "100%", marginInline: "auto" }}>
        <Outlet />
      </Content>

      <Footer style={{ textAlign: "center" }}>
        Exercício Integrador 03 — CRUD de Pessoas Físicas e Jurídicas ©{new Date().getFullYear()}
      </Footer>
    </Layout>
  );
}
