import { Usuario } from "./Usuario";

export class Administrador extends Usuario {
  #codigoSeguranca: string;

  constructor(nome: string, email: string) {
    super(nome, email);
    this.#codigoSeguranca = "abc"; // código padrão
  }

  public alterarCodigoSeguranca(novoCodigo: string): void {
    this.#codigoSeguranca = novoCodigo;
  }

  public getCodigoSeguranca(): string {
    return this.#codigoSeguranca;
  }

  public autenticarComCodigo(senha: string, codigoSeguranca: string): boolean {
    return super.autenticar(senha) && this.#codigoSeguranca === codigoSeguranca;
  }
}

