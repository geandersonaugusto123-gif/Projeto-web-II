package br.ueg.trindade.geanderson.geanderson_fullstack.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

@Entity
public class Usuario {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;
	@NotBlank @Size(max = 120)
	private String nome;
	@NotBlank @Size(max = 60)
	private String username;
	@JsonIgnore
	@NotBlank @Size(min = 6, max = 100)
	private String senha;
	@NotBlank @Email @Size(max = 160)
	private String email;

	public Usuario() {}
	public Long getId() { return id; }
	public void setId(Long id) { this.id = id; }
	public String getNome() { return nome; }
	public void setNome(String nome) { this.nome = nome; }
	public String getUsername() { return username; }
	public void setUsername(String username) { this.username = username; }
	@JsonIgnore public String getSenha() { return senha; }
	@JsonIgnore public void setSenha(String senha) { this.senha = senha; }
	public String getEmail() { return email; }
	public void setEmail(String email) { this.email = email; }
}
