package br.ueg.trindade.geanderson.geanderson_fullstack.controller;

import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;
import br.ueg.trindade.geanderson.geanderson_fullstack.model.Usuario;
import br.ueg.trindade.geanderson.geanderson_fullstack.model.UsuarioInput;
import br.ueg.trindade.geanderson.geanderson_fullstack.service.UsuarioService;

@RestController
@RequestMapping("/api/usuarios")
@CrossOrigin(origins = "http://localhost:5173")
public class UsuarioController {
	private final UsuarioService service;
	public UsuarioController(UsuarioService service) { this.service = service; }
	@GetMapping public List<Usuario> listar() { return service.listarTodos(); }
	@GetMapping("/{id}") public Usuario buscar(@PathVariable Long id) { return service.buscarPorId(id); }
	@PostMapping @ResponseStatus(HttpStatus.CREATED) public Usuario criar(@Valid @RequestBody UsuarioInput input) { return service.criar(input); }
	@PutMapping("/{id}") public Usuario atualizar(@PathVariable Long id, @Valid @RequestBody UsuarioInput input) { return service.atualizar(id, input); }
	@DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT) public void excluir(@PathVariable Long id) { service.excluir(id); }
}
