import { useEffect, useState, type FormEvent } from "react";
import api, { mensagemErro } from "../services/api";
import type { Produto } from "../types/Produto";

interface Props { produtoEditando: Produto | null; onSalvo: () => void; }
interface Dados { nome: string; descricao: string; preco: string; quantidadeEstoque: string; }
const vazio: Dados = { nome: "", descricao: "", preco: "", quantidadeEstoque: "0" };

export default function ProdutoForm({ produtoEditando, onSalvo }: Props) {
  const [dados, setDados] = useState<Dados>(vazio); const [erro, setErro] = useState(""); const [salvando, setSalvando] = useState(false);
  useEffect(() => { setDados(produtoEditando ? { nome: produtoEditando.nome, descricao: produtoEditando.descricao ?? "", preco: String(produtoEditando.preco), quantidadeEstoque: String(produtoEditando.quantidadeEstoque) } : vazio); setErro(""); }, [produtoEditando]);
  async function enviar(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setErro(""); setSalvando(true);
    const payload = { nome: dados.nome, descricao: dados.descricao, preco: Number(dados.preco), quantidadeEstoque: Number(dados.quantidadeEstoque) };
    try { if (produtoEditando) await api.put(`/produtos/${produtoEditando.id}`, payload); else await api.post("/produtos", payload); setDados(vazio); onSalvo(); }
    catch (error) { setErro(mensagemErro(error)); } finally { setSalvando(false); }
  }
  return <form onSubmit={enviar}>
    <h2>{produtoEditando ? "Editar produto" : "Cadastrar produto"}</h2>
    <label>Nome <input required maxLength={120} value={dados.nome} onChange={(e) => setDados({ ...dados, nome: e.target.value })} /></label>{" "}
    <label>Descrição <input maxLength={500} value={dados.descricao} onChange={(e) => setDados({ ...dados, descricao: e.target.value })} /></label>{" "}
    <label>Preço (R$) <input required type="number" min="0.01" step="0.01" value={dados.preco} onChange={(e) => setDados({ ...dados, preco: e.target.value })} /></label>{" "}
    <label>Quantidade em estoque <input required type="number" min="0" step="1" value={dados.quantidadeEstoque} onChange={(e) => setDados({ ...dados, quantidadeEstoque: e.target.value })} /></label>{" "}
    <button disabled={salvando}>{salvando ? "Salvando…" : produtoEditando ? "Salvar alterações" : "Cadastrar"}</button>{" "}
    {produtoEditando && <button type="button" onClick={onSalvo}>Cancelar edição</button>}{erro && <p role="alert">{erro}</p>}
  </form>;
}
