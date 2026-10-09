package br.ueg.trindade.geanderson.geanderson_fullstack.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import br.ueg.trindade.geanderson.geanderson_fullstack.model.Produto;

public interface ProdutoRepository extends JpaRepository<Produto, Long> {
	boolean existsByNomeIgnoreCase(String nome);
	boolean existsByNomeIgnoreCaseAndIdNot(String nome, Long id);
}
