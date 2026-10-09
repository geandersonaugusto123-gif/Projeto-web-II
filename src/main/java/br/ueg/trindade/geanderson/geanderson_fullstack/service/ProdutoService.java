package br.ueg.trindade.geanderson.geanderson_fullstack.service;

import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import br.ueg.trindade.geanderson.geanderson_fullstack.model.Produto;
import br.ueg.trindade.geanderson.geanderson_fullstack.repository.ProdutoRepository;

@Service
public class ProdutoService {
	private final ProdutoRepository repository;
	public ProdutoService(ProdutoRepository repository) { this.repository = repository; }
	public List<Produto> listarTodos() { return repository.findAll(); }
	public Produto buscarPorId(Long id) { return repository.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Produto não encontrado")); }
	public Produto criar(Produto entrada) { entrada.setNome(entrada.getNome().trim()); verificarNome(entrada.getNome(), null); entrada.setId(null); if (entrada.getDescricao() != null) entrada.setDescricao(entrada.getDescricao().trim()); return repository.save(entrada); }
	public Produto atualizar(Long id, Produto entrada) { Produto atual = buscarPorId(id); entrada.setNome(entrada.getNome().trim()); verificarNome(entrada.getNome(), id); atual.setNome(entrada.getNome()); atual.setDescricao(entrada.getDescricao() == null ? "" : entrada.getDescricao().trim()); atual.setPreco(entrada.getPreco()); atual.setQuantidadeEstoque(entrada.getQuantidadeEstoque()); return repository.save(atual); }
	public void excluir(Long id) { repository.delete(buscarPorId(id)); }
	private void verificarNome(String nome, Long id) {
		boolean existe = id == null ? repository.existsByNomeIgnoreCase(nome) : repository.existsByNomeIgnoreCaseAndIdNot(nome, id);
		if (existe) throw new ResponseStatusException(HttpStatus.CONFLICT, "Já existe um produto com esse nome");
	}
}
