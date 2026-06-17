import { useBuscadorUsuarios } from './hooks/useBuscadorUsuarios';

function App() {
  const {
    busca,
    setBusca,
    usuarios,
    isLoading,
    executarBusca
  } = useBuscadorUsuarios();

  return (
    <main
      style={{
        padding: '20px',
        fontFamily: 'sans-serif'
      }}
    >
      <h1>Buscador de Usuários</h1>

      <form onSubmit={executarBusca}>
        <input
          type="text"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          placeholder="Digite um nome..."
        />

        <button type="submit">
          Buscar
        </button>
      </form>

      {isLoading ? (
        <p> Carregando Usuários...</p>
      ) : (
        <ul>
          {usuarios.map((user) => (
            <li key={user.id}>
              {user.nome}
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

export default App;