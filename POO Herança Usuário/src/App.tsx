import { Usuario } from './models/Usuario';
import { Administrador } from './models/Administrador';
import './App.css';

function App() {
  const usuario = new Usuario("João", "joao@email.com");
  const admin = new Administrador("Ana", "ana@email.com");

  const usuarioAutenticado = usuario.autenticar("123");
  const adminAutenticado = admin.autenticarComCodigo("123", "abc");

  return (
    <div className="App">
      <h1>Teste de Usuário e Administrador</h1>
      <p>Usuário: {usuario.getNome()} - Autenticado: {usuarioAutenticado ? "Sim" : "Não"}</p>
      <p>Administrador: {admin.getNome()} - Autenticado com código: {adminAutenticado ? "Sim" : "Não"}</p>
    </div>
  );
}

export default App;
