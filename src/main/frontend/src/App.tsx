import { useState } from "react";
import UsuariosPage from "./pages/UsuariosPage";
import PermissoesPage from "./pages/PermissoesPage";
import ProdutosPage from "./pages/ProdutosPage";

type Pagina = "usuarios" | "permissoes" | "produtos";

export default function App() {
  const [pagina, setPagina] = useState<Pagina>("produtos");
  return <main>
    <h1>Cadastros</h1>
    <nav aria-label="Cadastros">
      <button type="button" aria-current={pagina === "usuarios" ? "page" : undefined} onClick={() => setPagina("usuarios")}>Usuários</button>{" "}
      <button type="button" aria-current={pagina === "permissoes" ? "page" : undefined} onClick={() => setPagina("permissoes")}>Permissões</button>{" "}
      <button type="button" aria-current={pagina === "produtos" ? "page" : undefined} onClick={() => setPagina("produtos")}>Produtos</button>
    </nav>
    {pagina === "usuarios" && <UsuariosPage />}
    {pagina === "permissoes" && <PermissoesPage />}
    {pagina === "produtos" && <ProdutosPage />}
  </main>;
}
