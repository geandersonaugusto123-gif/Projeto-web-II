package br.ueg.trindade.geanderson.geanderson_fullstack.controller;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import br.ueg.trindade.geanderson.geanderson_fullstack.model.Permissao;

@RestController
@RequestMapping("/permissoes")
public class PermissaoController {

	@GetMapping
	public List<Permissao> listar() {
		return List.of(
				new Permissao(1L, "ADMINISTRADOR", "Permissao para acessar todas as funcionalidades"),
				new Permissao(2L, "USUARIO", "Permissao para acessar funcionalidades basicas"));
	}

}
