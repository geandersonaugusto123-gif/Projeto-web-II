import { useCallback, useEffect, useState } from "react";
import UsuarioForm from "../components/UsuarioForm";
import UsuarioItem from "../components/UsuarioItem";
import api, { mensagemErro } from "../services/api";
import type { Usuario } from "../types/Usuario";

export default function UsuariosPage() {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]); const [editando, setEditando] = useState<Usuario | null>(null);
  const [carregando, setCarregando] = useState(true); const [erro, setErro] = useState("");
  const carregar = useCallback(async () => {
    setCarregando(true); setErro("");
    try { const resposta = await api.get<Usuario[]>("/usuarios"); setUsuarios(resposta.data); }
    catch (error) { setErro(mensagemErro(error)); } finally { setCarregando(false); }
  }, []);
  useEffect(() => { void carregar(); }, [carregar]);
  async function excluir(id: number) {
    if (!window.confirm("Deseja realmente excluir este usuário?")) return;
    try { await api.delete(`/usuarios/${id}`); if (editando?.id === id) setEditando(null); await carregar(); }
    catch (error) { setErro(mensagemErro(error)); }
  }
  return <section>
    <h1>Usuários</h1>
    <UsuarioForm key={editando?.id ?? "novo"} usuarioEditando={editando} onSalvo={() => { setEditando(null); void carregar(); }} />
    <h2>Usuários cadastrados</h2>
    {carregando ? <p>Carregando usuários…</p> : erro ? <p role="alert">{erro} <button onClick={() => void carregar()}>Tentar novamente</button></p> : usuarios.length === 0 ? <p>Nenhum usuário cadastrado.</p> : <ul>{usuarios.map((usuario) => <UsuarioItem key={usuario.id} usuario={usuario} onEditar={setEditando} onExcluir={(id) => void excluir(id)} />)}</ul>}
  </section>;
}
