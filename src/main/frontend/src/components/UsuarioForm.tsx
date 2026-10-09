import { useEffect, useState, type FormEvent } from "react";
import api, { mensagemErro } from "../services/api";
import type { Usuario, UsuarioInput } from "../types/Usuario";

interface Props { usuarioEditando: Usuario | null; onSalvo: () => void; }
const vazio: UsuarioInput = { nome: "", username: "", email: "", senha: "" };

export default function UsuarioForm({ usuarioEditando, onSalvo }: Props) {
  const [dados, setDados] = useState<UsuarioInput>(vazio);
  const [erro, setErro] = useState("");
  const [salvando, setSalvando] = useState(false);
  useEffect(() => {
    setDados(usuarioEditando ? { nome: usuarioEditando.nome, username: usuarioEditando.username, email: usuarioEditando.email, senha: "" } : vazio);
    setErro("");
  }, [usuarioEditando]);
  function alterar(campo: keyof UsuarioInput, valor: string) { setDados((atual) => ({ ...atual, [campo]: valor })); }
  async function enviar(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setErro(""); setSalvando(true);
    try {
      if (usuarioEditando) await api.put(`/usuarios/${usuarioEditando.id}`, dados);
      else await api.post("/usuarios", dados);
      setDados(vazio); onSalvo();
    } catch (error) { setErro(mensagemErro(error)); }
    finally { setSalvando(false); }
  }
  return (
    <form onSubmit={enviar}>
      <h2>{usuarioEditando ? "Editar usuário" : "Cadastrar usuário"}</h2>
      <label>Nome <input required maxLength={120} value={dados.nome} onChange={(e) => alterar("nome", e.target.value)} /></label>{" "}
      <label>Username <input required maxLength={60} value={dados.username} onChange={(e) => alterar("username", e.target.value)} /></label>{" "}
      <label>E-mail <input required type="email" maxLength={160} value={dados.email} onChange={(e) => alterar("email", e.target.value)} /></label>{" "}
      <label>Senha {usuarioEditando ? "(deixe em branco para manter)" : ""}<input type="password" required={!usuarioEditando} minLength={usuarioEditando ? undefined : 6} maxLength={100} value={dados.senha ?? ""} onChange={(e) => alterar("senha", e.target.value)} /></label>{" "}
      <button disabled={salvando}>{salvando ? "Salvando…" : usuarioEditando ? "Salvar alterações" : "Cadastrar"}</button>{" "}
      {usuarioEditando && <button type="button" onClick={onSalvo}>Cancelar edição</button>}
      {erro && <p role="alert">{erro}</p>}
    </form>
  );
}
