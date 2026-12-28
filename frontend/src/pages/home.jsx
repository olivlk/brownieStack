import '../styles/pagesStyle/home.css'
import '../styles/pagesStyle/antigos.css'
import '../styles/components/heroSlider.css'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Header from '../component/clientHeader'
import Footer from '../component/clientFooter'
import Revelar from '../component/revelar'
import Carrossel from '../component/carrosel'

const products = [
  {
    name: 'Tradicional',
    description: 'Brownie artesanal com sabor intenso de chocolate.',
    category: 'CLÁSSICO',
  },
  {
    name: 'Brigadeiro',
    description: 'Brownie acompanhado de um delicioso recheio de brigadeiro.',
    category: 'RECHEADO',
  },
  {
    name: 'Ninho',
    description: 'A combinação de chocolate com um cremoso recheio de Ninho.',
    category: 'RECHEADO',
  },
  {
    name: 'Ovomaltine',
    description: 'Uma combinação de chocolate com a crocância de Ovomaltine.',
    category: 'ESPECIAL',
  },
  {
    name: 'Nutella',
    description: 'Brownie com um recheio cremoso de Nutella.',
    category: 'ESPECIAL',
  },
]

// para usar mais fotos, coloque em public/brownies e acrescente o nome aqui
const photos = ['cortado', 'mordido', 'varios']
const featuredProducts = products.filter((product) =>
  ['Tradicional', 'Brigadeiro', 'Nutella', 'Ninho'].includes(product.name)
)

function Home() {
  const [atual, setAtual] = useState(0)
  const [anterior, setAnterior] = useState(null)

  function irPara(novo) {
    setAnterior(atual)
    setAtual(novo)
  }

  useEffect(() => {
    const timer = setTimeout(() => irPara((atual + 1) % photos.length), 6000)
    return () => clearTimeout(timer)
  }, [atual])

  function mover(passo) {
    irPara((atual + passo + photos.length) % photos.length)
  }

  return (
    <div className="client-page">
      <Header />

      <main>
        <section className="slider" id="inicio">
          {photos.map((photo, i) => (
            <img
              key={photo}
              src={`/brownies/${photo}.jpg`}
              alt=""
              className={`slide ${i === atual ? 'ativo' : ''} ${i === anterior ? 'saindo' : ''} ${i === atual && anterior !== null ? 'entrando' : ''}`}   // ← é esta linha
            />
          ))}

          <div className="slider-texto">
            <h1>Pequenos momentos, <span>grandes sabores.</span></h1>
            <p>Criando um mundo de chocolate e muita aventura</p>            
          </div>
        </section>

        <section className="featured-section" id="sabores">
          <Revelar>
            <div className="section-heading">
              <span>OS FAVORITOS</span>
              <h2>Os mais aclamados da casa!</h2>
              <p>Alguns sabores que merecem um lugar especial no seu dia.</p>
            </div>
          </Revelar>

          <Revelar atraso={200}>
            <Carrossel produtos={featuredProducts} />
          </Revelar>

          <Link to="/cardapio" className="menu-button">
            cardápio completo
          </Link>
        </section>

        <section className="client-about-section" id="sobre">
          <Revelar>
            <div>
               <em><span>ESSÊNCIA AMS</span></em> 
               <em><h2>Trazemos uma forma diferente de ajudar os que precisam.</h2></em> 
            </div>
          </Revelar>

          <Revelar atraso={200}>
            <p>
              A brownieStack nasceu da paixão por criar doces especiais e da
              oportunidade que a Etec SG nos proporcionou com o corujão.
              Cada brownie é preparado pensando nos detalhes, na qualidade dos
              ingredientes e, principalmente, em como domar a fome de quem vai
              saborear.
            </p>
          </Revelar>
        </section>


      </main>

      <Footer />
    </div>
  )
}

export default Home
