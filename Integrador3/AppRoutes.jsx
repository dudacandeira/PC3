import { Navigate, Route, Routes } from "react-router-dom";
import MainLayout from "../layout/MainLayout.jsx";
import PessoaFormOO from "../components/cadastrapessoa/PessoaFormOO.jsx";
import ListaPessoas from "../components/listapessoas/ListaPessoas.jsx";
import VisualizaPessoa from "../components/visualizapessoa/VisualizaPessoa.jsx";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Navigate to="/cadastrar" replace />} />
        <Route path="cadastrar" element={<PessoaFormOO key="cadastro" />} />
        <Route path="listar" element={<ListaPessoas />} />
        <Route path="visualizar/:tipo/:id" element={<VisualizaPessoa />} />
        <Route path="editar/:tipo/:id" element={<PessoaFormOO key="edicao" />} />
        <Route path="*" element={<Navigate to="/cadastrar" replace />} />
      </Route>
    </Routes>
  );
}
