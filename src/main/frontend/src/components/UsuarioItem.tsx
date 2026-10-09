import type { Usuario } from "../types/Usuario";

interface Props { usuario: Usuario; onEditar: (usuario: Usuario) => void; onExcluir: (id: number) => void; }

export default function UsuarioItem({ usuario, onEditar, onExcluir }: Props) {
  return (
    <li>
      <strong>{usuario.nome}</strong> — @{usuario.username} — {usuario.email} (ID {usuario.id}){" "}
      <button type="button" onClick={() => onEditar(usuario)}>Editar</button>{" "}
      <button type="button" onClick={() => onExcluir(usuario.id)}>Excluir</button>
    </li>
  );
}
