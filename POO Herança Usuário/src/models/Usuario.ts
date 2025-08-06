export class Usuario {
  #nome: string;
  #email: string;
  #senha: string;

  constructor(nome: string, email: string) {
    this.#nome = nome;
    this.#email = email;
    this.#senha = "123"; // senha padrão
  }

  public autenticar(senha: string): boolean {
    return this.#senha === senha;
  }

  public getNome(): string {
    return this.#nome;
  }

  public getEmail(): string {
    return this.#email;
  }
}