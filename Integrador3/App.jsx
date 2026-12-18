import { BrowserRouter } from "react-router-dom";
import { ConfigProvider } from "antd";
import ptBR from "antd/locale/pt_BR";
import dayjs from "dayjs";
import "dayjs/locale/pt-br";
import AppRoutes from "./routes/AppRoutes.jsx";

dayjs.locale("pt-br");

export default function App() {
  return (
    <ConfigProvider locale={ptBR}>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </ConfigProvider>
  );
}
