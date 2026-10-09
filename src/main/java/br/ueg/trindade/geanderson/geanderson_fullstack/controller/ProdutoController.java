package br.ueg.trindade.geanderson.geanderson_fullstack.controller;

import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;
import br.ueg.trindade.geanderson.geanderson_fullstack.model.Produto;
import br.ueg.trindade.geanderson.geanderson_fullstack.service.ProdutoService;

@RestController
@RequestMapping("/api/produtos")
@CrossOrigin(origins = "http://localhost:5173")
public class ProdutoController {
	private final ProdutoService service;
	public ProdutoController(ProdutoService service) { this.service = service; }
	@GetMapping public List<Produto> listar() { return service.listarTodos(); }
	@GetMapping("/{id}") public Produto buscar(@PathVariable Long id) { return service.buscarPorId(id); }
	@PostMapping @ResponseStatus(HttpStatus.CREATED) public Produto criar(@Valid @RequestBody Produto produto) { return service.criar(produto); }
	@PutMapping("/{id}") public Produto atualizar(@PathVariable Long id, @Valid @RequestBody Produto produto) { return service.atualizar(id, produto); }
	@DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT) public void excluir(@PathVariable Long id) { service.excluir(id); }
}
