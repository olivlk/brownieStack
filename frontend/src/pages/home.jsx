import '../styles/pagesStyle/home.css'
import { Link } from 'react-router-dom'
import Header from '../component/clientHeader'
import Footer from '../component/clientFooter'
import Revelar from '../component/revelar'
import Carrossel from '../component/carrosel'

import '../styles/pagesStyle/antigos.css'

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

const photos = ['pilha', 'assados']
const featuredProducts = products.filter((product) =>
  ['Tradicional', 'Brigadeiro', 'Nutella', 'Ninho'].includes(product.name)
)

function Home() {
  return (
    <div className="client-page">
      <Header />

      <main>
        <section className="collage-hero" id="inicio">
          {photos.map((photo, index) => (
            <img
              key={photo}
              src={`/brownies/${photo}.jpg`}
              alt="Brownies de chocolate"
              className={`collage-photo photo-${index + 1}`}
            />
          ))}

          <div className="collage-content">
            <Revelar>
              <h1>
                Pequenos momentos,
                <span> grandes sabores.</span>
              </h1>
            </Revelar>

            <Revelar atraso={150}>
              <p>
                Brownies artesanais preparados com carinho,
                ingredientes selecionados e muito chocolate.
              </p>
            </Revelar>

            <Revelar atraso={300}>
              <a href="#sabores" className="collage-button">
                Conheça nossos sabores
              </a>
            </Revelar>
          </div>
        </section>

        <section className="featured-section" id="sabores">
          <Revelar>
            <div className="section-heading">
              <span>OS QUERIDINHOS</span>
              <h2>Os favoritos da casa.</h2>
              <p>Alguns sabores que merecem um lugar especial no seu dia.</p>
            </div>
          </Revelar>

          <Revelar atraso={200}>
            <Carrossel produtos={featuredProducts} />
          </Revelar>

          <Link to="/cardapio" className="menu-button">
            Conheça nosso cardápio completo
            <span>→</span>
          </Link>
        </section>

        <section className="client-about-section" id="sobre">
          <Revelar>
            <div>
              <span>NOSSA ESSÊNCIA</span>
              <h2>Mais que um doce, uma experiência.</h2>
            </div>
          </Revelar>

          <Revelar atraso={200}>
            <p>
              A brownieStack nasceu da paixão por criar doces especiais.
              Cada brownie é preparado pensando nos detalhes, na qualidade
              dos ingredientes e, principalmente, em quem vai saborear.
            </p>
          </Revelar>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default Home
