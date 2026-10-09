import { useEffect, useState, type FormEvent } from "react";
import api, { mensagemErro } from "../services/api";
import type { Permissao } from "../types/Permissao";

interface Props { permissaoEditando: Permissao | null; onSalvo: () => void; }
interface Dados { nome: string; descricao: string; }
const vazio: Dados = { nome: "", descricao: "" };

export default function PermissaoForm({ permissaoEditando, onSalvo }: Props) {
  const [dados, setDados] = useState<Dados>(vazio); const [erro, setErro] = useState(""); const [salvando, setSalvando] = useState(false);
  useEffect(() => { setDados(permissaoEditando ? { nome: permissaoEditando.nome, descricao: permissaoEditando.descricao } : vazio); setErro(""); }, [permissaoEditando]);
  async function enviar(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setErro(""); setSalvando(true);
    try { if (permissaoEditando) await api.put(`/permissoes/${permissaoEditando.id}`, dados); else await api.post("/permissoes", dados); setDados(vazio); onSalvo(); }
    catch (error) { setErro(mensagemErro(error)); } finally { setSalvando(false); }
  }
  return <form onSubmit={enviar}>
    <h2>{permissaoEditando ? "Editar permissão" : "Cadastrar permissão"}</h2>
    <label>Nome <input required maxLength={80} value={dados.nome} onChange={(e) => setDados({ ...dados, nome: e.target.value })} /></label>{" "}
    <label>Descrição <input required maxLength={250} value={dados.descricao} onChange={(e) => setDados({ ...dados, descricao: e.target.value })} /></label>{" "}
    <button disabled={salvando}>{salvando ? "Salvando…" : permissaoEditando ? "Salvar alterações" : "Cadastrar"}</button>{" "}
    {permissaoEditando && <button type="button" onClick={onSalvo}>Cancelar edição</button>}{erro && <p role="alert">{erro}</p>}
  </form>;
}
