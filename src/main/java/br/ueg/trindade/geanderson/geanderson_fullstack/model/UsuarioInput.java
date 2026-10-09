package br.ueg.trindade.geanderson.geanderson_fullstack.model;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class UsuarioInput {
	@NotBlank @Size(max = 120)
	private String nome;
	@NotBlank @Size(max = 60)
	private String username;
	@Size(max = 100)
	private String senha;
	@NotBlank @Email @Size(max = 160)
	private String email;

	public String getNome() { return nome; }
	public void setNome(String nome) { this.nome = nome; }
	public String getUsername() { return username; }
	public void setUsername(String username) { this.username = username; }
	public String getSenha() { return senha; }
	public void setSenha(String senha) { this.senha = senha; }
	public String getEmail() { return email; }
	public void setEmail(String email) { this.email = email; }
}
