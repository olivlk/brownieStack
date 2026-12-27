import '../styles/components/navbar.css'
import { NavLink } from 'react-router-dom'

function Navbar() {
  const links = [
    { name: 'Dashboard', path: '/dashboard', icon: '▦' },
    { name: 'Produtos', path: '/products', icon: '▤' },
    { name: 'Estoque', path: '/inventory', icon: '▣' },
    { name: 'Pedidos', path: '/orders', icon: '▧' },
    { name: 'Clientes', path: '/customers', icon: '♙' },
    { name: 'Relatórios', path: '/reports', icon: '▥' }
  ]

  return (
    <aside className="sidebar">
      <div className="logo">
        <h2>brownieStack<span>/</span></h2>
        <p>PAINEL DE GERENCIAMENTO</p>
      </div>

      <nav className="navigation">
        <span className="menu-label">MENU PRINCIPAL</span>

        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            end={link.path === '/'}
          >
            <span>{link.icon}</span>
            {link.name}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <p>BrownieStack © 2026</p>
        <span>Versão 1.0.0</span>
      </div>
    </aside>
  )
}

export default Navbar
