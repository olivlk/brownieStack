import '../styles/components/header.css'
function Header({ title, subtitle }) {
  return (
    <header className="topbar">
      <div>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>

      <div className="user-profile">
        <div className="user-avatar">A</div>

        <div>
          <strong>Administrador</strong>
          <span>Gerenciamento</span>
        </div>
      </div>
    </header>
  )
}

export default Header
