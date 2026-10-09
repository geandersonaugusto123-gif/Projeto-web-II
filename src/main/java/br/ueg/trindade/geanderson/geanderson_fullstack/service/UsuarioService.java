package br.ueg.trindade.geanderson.geanderson_fullstack.service;

import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.server.ResponseStatusException;
import br.ueg.trindade.geanderson.geanderson_fullstack.model.Usuario;
import br.ueg.trindade.geanderson.geanderson_fullstack.model.UsuarioInput;
import br.ueg.trindade.geanderson.geanderson_fullstack.repository.UsuarioRepository;

@Service
public class UsuarioService {
	private final UsuarioRepository repository;
	private final PasswordEncoder passwordEncoder;
	public UsuarioService(UsuarioRepository repository, PasswordEncoder passwordEncoder) { this.repository = repository; this.passwordEncoder = passwordEncoder; }

	public List<Usuario> listarTodos() { return repository.findAll(); }
	public Usuario buscarPorId(Long id) {
		return repository.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Usuário não encontrado"));
	}
	public Usuario criar(UsuarioInput input) {
		if (input.getSenha() == null || input.getSenha().isBlank()) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "A senha é obrigatória no cadastro");
		}
		validarTamanhoSenha(input.getSenha());
		normalizar(input);
		validarUnicidade(input, null);
		Usuario usuario = new Usuario();
		aplicar(usuario, input, true);
		return repository.save(usuario);
	}
	public Usuario atualizar(Long id, UsuarioInput input) {
		Usuario usuario = buscarPorId(id);
		normalizar(input);
		validarUnicidade(input, id);
		if (input.getSenha() != null && !input.getSenha().isBlank()) validarTamanhoSenha(input.getSenha());
		aplicar(usuario, input, false);
		return repository.save(usuario);
	}
	public void excluir(Long id) { repository.delete(buscarPorId(id)); }

	private void validarUnicidade(UsuarioInput input, Long id) {
		boolean usernameDuplicado = id == null ? repository.existsByUsernameIgnoreCase(input.getUsername()) : repository.existsByUsernameIgnoreCaseAndIdNot(input.getUsername(), id);
		boolean emailDuplicado = id == null ? repository.existsByEmailIgnoreCase(input.getEmail()) : repository.existsByEmailIgnoreCaseAndIdNot(input.getEmail(), id);
		if (usernameDuplicado) throw new ResponseStatusException(HttpStatus.CONFLICT, "Este username já está cadastrado");
		if (emailDuplicado) throw new ResponseStatusException(HttpStatus.CONFLICT, "Este e-mail já está cadastrado");
	}
	private void aplicar(Usuario usuario, UsuarioInput input, boolean novo) {
		usuario.setNome(input.getNome().trim());
		usuario.setUsername(input.getUsername().trim());
		usuario.setEmail(input.getEmail().trim());
		if (novo || (input.getSenha() != null && !input.getSenha().isBlank())) usuario.setSenha(passwordEncoder.encode(input.getSenha()));
	}
	private void normalizar(UsuarioInput input) {
		input.setNome(input.getNome().trim());
		input.setUsername(input.getUsername().trim());
		input.setEmail(input.getEmail().trim());
	}
	private void validarTamanhoSenha(String senha) {
		if (senha.length() < 6) throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "A senha deve ter pelo menos 6 caracteres");
	}
}
