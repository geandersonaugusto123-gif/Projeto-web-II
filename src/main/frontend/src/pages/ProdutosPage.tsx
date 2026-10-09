import { useCallback, useEffect, useState } from "react";
import ProdutoForm from "../components/ProdutoForm";
import ProdutoItem from "../components/ProdutoItem";
import api, { mensagemErro } from "../services/api";
import type { Produto } from "../types/Produto";

export default function ProdutosPage() {
  const [produtos, setProdutos] = useState<Produto[]>([]); const [editando, setEditando] = useState<Produto | null>(null);
  const [carregando, setCarregando] = useState(true); const [erro, setErro] = useState("");
  const carregar = useCallback(async () => {
    setCarregando(true); setErro("");
    try { const resposta = await api.get<Produto[]>("/produtos"); setProdutos(resposta.data); }
    catch (error) { setErro(mensagemErro(error)); } finally { setCarregando(false); }
  }, []);
  useEffect(() => { void carregar(); }, [carregar]);
  async function excluir(id: number) {
    if (!window.confirm("Deseja realmente excluir este produto?")) return;
    try { await api.delete(`/produtos/${id}`); if (editando?.id === id) setEditando(null); await carregar(); }
    catch (error) { setErro(mensagemErro(error)); }
  }
  return <section>
    <h1>Produtos</h1>
    <ProdutoForm key={editando?.id ?? "novo"} produtoEditando={editando} onSalvo={() => { setEditando(null); void carregar(); }} />
    <h2>Produtos cadastrados</h2>
    {carregando ? <p>Carregando produtos…</p> : erro ? <p role="alert">{erro} <button onClick={() => void carregar()}>Tentar novamente</button></p> : produtos.length === 0 ? <p>Nenhum produto cadastrado.</p> : <ul>{produtos.map((produto) => <ProdutoItem key={produto.id} produto={produto} onEditar={setEditando} onExcluir={(id) => void excluir(id)} />)}</ul>}
  </section>;
}
