import { useCallback, useEffect, useState } from "react";
import PermissaoForm from "../components/PermissaoForm";
import PermissaoItem from "../components/PermissaoItem";
import api, { mensagemErro } from "../services/api";
import type { Permissao } from "../types/Permissao";

export default function PermissoesPage() {
  const [permissoes, setPermissoes] = useState<Permissao[]>([]); const [editando, setEditando] = useState<Permissao | null>(null);
  const [carregando, setCarregando] = useState(true); const [erro, setErro] = useState("");
  const carregar = useCallback(async () => {
    setCarregando(true); setErro("");
    try { const resposta = await api.get<Permissao[]>("/permissoes"); setPermissoes(resposta.data); }
    catch (error) { setErro(mensagemErro(error)); } finally { setCarregando(false); }
  }, []);
  useEffect(() => { void carregar(); }, [carregar]);
  async function excluir(id: number) {
    if (!window.confirm("Deseja realmente excluir esta permissão?")) return;
    try { await api.delete(`/permissoes/${id}`); if (editando?.id === id) setEditando(null); await carregar(); }
    catch (error) { setErro(mensagemErro(error)); }
  }
  return <section>
    <h1>Permissões</h1>
    <PermissaoForm key={editando?.id ?? "novo"} permissaoEditando={editando} onSalvo={() => { setEditando(null); void carregar(); }} />
    <h2>Permissões cadastradas</h2>
    {carregando ? <p>Carregando permissões…</p> : erro ? <p role="alert">{erro} <button onClick={() => void carregar()}>Tentar novamente</button></p> : permissoes.length === 0 ? <p>Nenhuma permissão cadastrada.</p> : <ul>{permissoes.map((permissao) => <PermissaoItem key={permissao.id} permissao={permissao} onEditar={setEditando} onExcluir={(id) => void excluir(id)} />)}</ul>}
  </section>;
}
