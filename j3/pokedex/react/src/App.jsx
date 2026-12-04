// Variables starting with VITE_ are read from .env at build time
console.log(import.meta.env.VITE_API_URL)

function App() {
  return <h1>Pokédex</h1>
}

export default App
