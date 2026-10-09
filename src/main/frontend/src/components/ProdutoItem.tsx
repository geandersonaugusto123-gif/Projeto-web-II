import type { Produto } from "../types/Produto";

interface Props { produto: Produto; onEditar: (produto: Produto) => void; onExcluir: (id: number) => void; }

export default function ProdutoItem({ produto, onEditar, onExcluir }: Props) {
  return (
    <li>
      <strong>{produto.nome}</strong> — {produto.descricao || "Sem descrição"} — R$ {produto.preco.toFixed(2)} — estoque: {produto.quantidadeEstoque} (ID {produto.id}){" "}
      <button type="button" onClick={() => onEditar(produto)}>Editar</button>{" "}
      <button type="button" onClick={() => onExcluir(produto.id)}>Excluir</button>
    </li>
  );
}
