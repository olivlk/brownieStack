import { useEffect, useState } from 'react'
import ProductCard from './productCard'
import '../styles/components/carrosel.css'

function Carrossel({ produtos, intervalo = 3000 }) {
  const [indice, setIndice] = useState(0)
  const [pausado, setPausado] = useState(false)
  const [animar, setAnimar] = useState(true)
  const total = produtos.length

  // avança um card a cada intervalo, exceto com o mouse em cima
  useEffect(() => {
    const semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (pausado || semMovimento.matches) return

    const timer = setInterval(() => {
      setAnimar(true)
      setIndice((atual) => Math.min(atual + 1, total))
    }, intervalo)

    return () => clearInterval(timer)
  }, [pausado, intervalo, total])

  // ao chegar na cópia, volta para o começo sem animação
  function aoTerminar(evento) {
    if (evento.target !== evento.currentTarget) return
    if (indice >= total) {
      setAnimar(false)
      setIndice(0)
    }
  }

  return (
    <div
      className="carrossel"
      onMouseEnter={() => setPausado(true)}
      onMouseLeave={() => setPausado(false)}
    >
      <div
        className={`carrossel-trilho ${animar ? '' : 'sem-animacao'}`}
        style={{
          transform: `translateX(calc(${-indice} * (var(--card) + var(--gap))))`,
        }}
        onTransitionEnd={aoTerminar}
      >
        {[...produtos, ...produtos].map((product, i) => (
          <ProductCard
            key={`${product.name}-${i}`}
            {...product}
            className={i < indice ? 'saindo' : i >= indice + 3 ? 'esperando' : ''}
            oculto={i >= total}
          />
        ))}
      </div>
    </div>
  )
}

export default Carrossel
