package br.ueg.trindade.geanderson.geanderson_fullstack.service;

import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import br.ueg.trindade.geanderson.geanderson_fullstack.model.Permissao;
import br.ueg.trindade.geanderson.geanderson_fullstack.repository.PermissaoRepository;

@Service
public class PermissaoService {
	private final PermissaoRepository repository;
	public PermissaoService(PermissaoRepository repository) { this.repository = repository; }
	public List<Permissao> listarTodos() { return repository.findAll(); }
	public Permissao buscarPorId(Long id) { return repository.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Permissão não encontrada")); }
	public Permissao criar(Permissao entrada) { entrada.setNome(entrada.getNome().trim()); entrada.setDescricao(entrada.getDescricao().trim()); verificarNome(entrada.getNome(), null); entrada.setId(null); return repository.save(entrada); }
	public Permissao atualizar(Long id, Permissao entrada) { Permissao atual = buscarPorId(id); entrada.setNome(entrada.getNome().trim()); verificarNome(entrada.getNome(), id); atual.setNome(entrada.getNome()); atual.setDescricao(entrada.getDescricao().trim()); return repository.save(atual); }
	public void excluir(Long id) { repository.delete(buscarPorId(id)); }
	private void verificarNome(String nome, Long id) {
		boolean existe = id == null ? repository.existsByNomeIgnoreCase(nome) : repository.existsByNomeIgnoreCaseAndIdNot(nome, id);
		if (existe) throw new ResponseStatusException(HttpStatus.CONFLICT, "Já existe uma permissão com esse nome");
	}
}
