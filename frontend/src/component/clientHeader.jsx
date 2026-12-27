import '../styles/components/clientHeader.css'

function ClientHeader() {
  return (
    <header className="client-header">
      <a href="#" className="client-logo">
        brownieStack<span>/&gt;</span>
      </a>

      <nav>
        <a href="#inicio">Início</a>
        <a href="#sabores">Nossos sabores</a>
        <a href="#sobre">Sobre nós</a>
      </nav>
    </header>
  )
}

export default ClientHeader