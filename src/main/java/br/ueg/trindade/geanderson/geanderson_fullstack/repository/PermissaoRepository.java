package br.ueg.trindade.geanderson.geanderson_fullstack.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import br.ueg.trindade.geanderson.geanderson_fullstack.model.Permissao;

public interface PermissaoRepository extends JpaRepository<Permissao, Long> {
	boolean existsByNomeIgnoreCase(String nome);
	boolean existsByNomeIgnoreCaseAndIdNot(String nome, Long id);
}
