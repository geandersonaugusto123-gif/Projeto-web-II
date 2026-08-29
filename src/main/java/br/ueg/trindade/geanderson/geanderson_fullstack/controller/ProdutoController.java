package br.ueg.trindade.geanderson.geanderson_fullstack.controller;

import java.math.BigDecimal;
import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import br.ueg.trindade.geanderson.geanderson_fullstack.model.Produto;

@RestController
@RequestMapping("/produtos")
public class ProdutoController {

	@GetMapping
	public List<Produto> listar() {
		return List.of(
				new Produto(1L, "Notebook", "Notebook para estudos e trabalho", new BigDecimal("3500.00"), 5),
				new Produto(2L, "Mouse", "Mouse sem fio", new BigDecimal("89.90"), 20));
	}

}
