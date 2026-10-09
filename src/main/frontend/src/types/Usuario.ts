export interface Usuario {
  id: number;
  nome: string;
  username: string;
  email: string;
}

export interface UsuarioInput {
  nome: string;
  username: string;
  senha?: string;
  email: string;
}
