import '../styles/components/clientHeader.css'
import { Link } from 'react-router-dom'
import logo from '../assets/logo.png'

function ClientHeader() {
  return (
    <header className="client-header">
      <Link to="/" className="client-logo">
        <img src={logo} alt="" />
        <div>
          <span>&lt;</span><span className='logo-brownie'>brownie</span><span className="logo-stack">Stack</span><span>/&gt;</span>
        </div>
      </Link>

      <nav>
        <a href="/#inicio">Home</a>
        <a href="/#sabores">Favoritos</a>

        <Link to="/sobre">Sobre nós</Link>
        <Link to="/cardapio">Nosso cardápio</Link>
        <Link to="/corujao">Corujão</Link>
      </nav>
    </header>
  )
}

export default ClientHeader
