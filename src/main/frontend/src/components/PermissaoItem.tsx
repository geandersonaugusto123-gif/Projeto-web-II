import type { Permissao } from "../types/Permissao";

interface Props { permissao: Permissao; onEditar: (permissao: Permissao) => void; onExcluir: (id: number) => void; }

export default function PermissaoItem({ permissao, onEditar, onExcluir }: Props) {
  return (
    <li>
      <strong>{permissao.nome}</strong> — {permissao.descricao} (ID {permissao.id}){" "}
      <button type="button" onClick={() => onEditar(permissao)}>Editar</button>{" "}
      <button type="button" onClick={() => onExcluir(permissao.id)}>Excluir</button>
    </li>
  );
}
