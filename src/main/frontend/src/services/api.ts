import axios from "axios";

const api = axios.create({ baseURL: "http://localhost:8080/api" });

export function mensagemErro(error: unknown): string {
  if (axios.isAxiosError<{ detail?: string; message?: string }>(error)) {
    return error.response?.data?.detail ?? error.response?.data?.message ?? "Não foi possível concluir a operação. Confira os dados e tente novamente.";
  }
  return "Ocorreu um erro inesperado.";
}

export default api;
