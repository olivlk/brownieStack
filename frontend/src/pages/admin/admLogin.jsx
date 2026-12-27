import '../../styles/pagesStyle/admLogin.css'
import { useState } from 'react'
import logo from '../../assets/logo.png'


function AdmLogin() {
    const [showPassword, setShowPassword] = useState(false)

    function handleSubmit(event) {
        event.preventDefault()
        alert('A autenticação será implementada posteriormente.')
    }

    return (
        <main className="login-page">
            <section className="login-card">

                <div className="login-brand">
                    <img src={logo} alt="Logo brownieStack" className="login-logo" />

                    <p>PAINEL ADMINISTRATIVO</p>
                </div>

                <div className="login-heading">
                    <h2>Bem-vindo de volta!</h2>
                    <p>Entre com suas credenciais para continuar.</p>
                </div>

                <form onSubmit={handleSubmit} className="login-form">

                    <div className="form-group">
                        <label htmlFor="email">E-mail</label>
                        <input
                            id="email"
                            type="email"
                            placeholder="admin@brownieStack.com"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Senha</label>

                        <div className="password-input">
                            <input
                                id="password"
                                type={showPassword ? 'text' : 'password'}
                                placeholder="Digite sua senha"
                                required
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? 'Ocultar' : 'Mostrar'}
                            </button>
                        </div>
                    </div>

                    <button type="submit" className="login-button">
                        Entrar no painel
                        <span>→</span>
                    </button>

                </form>

                <div className="login-footer">
                    <span>© 2026 brownieStack</span>
                    <span>Área restrita ao administrador</span>
                </div>

            </section>
        </main>
    )
}

export default AdmLogin