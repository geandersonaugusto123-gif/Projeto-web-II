package br.ueg.trindade.geanderson.geanderson_fullstack.controller;

import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;
import br.ueg.trindade.geanderson.geanderson_fullstack.model.Permissao;
import br.ueg.trindade.geanderson.geanderson_fullstack.service.PermissaoService;

@RestController
@RequestMapping("/api/permissoes")
@CrossOrigin(origins = "http://localhost:5173")
public class PermissaoController {
	private final PermissaoService service;
	public PermissaoController(PermissaoService service) { this.service = service; }
	@GetMapping public List<Permissao> listar() { return service.listarTodos(); }
	@GetMapping("/{id}") public Permissao buscar(@PathVariable Long id) { return service.buscarPorId(id); }
	@PostMapping @ResponseStatus(HttpStatus.CREATED) public Permissao criar(@Valid @RequestBody Permissao permissao) { return service.criar(permissao); }
	@PutMapping("/{id}") public Permissao atualizar(@PathVariable Long id, @Valid @RequestBody Permissao permissao) { return service.atualizar(id, permissao); }
	@DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT) public void excluir(@PathVariable Long id) { service.excluir(id); }
}
