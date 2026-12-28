import '../styles/pagesStyle/menuPage.css'
import Header from '../component/clientHeader'
import Footer from '../component/clientFooter'
import HeroSlider from '../component/heroSlider'
import Revelar from '../component/revelar'

const products = [
  {
    name: 'Tradicional',
    description: 'Brownie artesanal com sabor intenso de chocolate.',
    category: 'CLÁSSICO',
    price: 'R$ 00,00',
    image: '/brownies/tradicional.jpg',
  },
  {
    name: 'Brigadeiro',
    description: 'Brownie acompanhado de um delicioso recheio de brigadeiro.',
    category: 'RECHEADO',
    price: 'R$ 00,00',
    image: '/brownies/brigadeiro.jpg',
  },
  {
    name: 'Ninho',
    description: 'Chocolate com um cremoso recheio de Ninho.',
    category: 'RECHEADO',
    price: 'R$ 00,00',
    image: '/brownies/ninho.jpg',
  },
  {
    name: 'Ovomaltine',
    description: 'Chocolate com a crocância de Ovomaltine.',
    category: 'ESPECIAL',
    price: 'R$ 00,00',
    image: '/brownies/ovomaltine.jpg',
  },
  {
    name: 'Nutella',
    description: 'Brownie com um recheio cremoso de Nutella.',
    category: 'ESPECIAL',
    price: 'R$ 00,00',
    image: '/brownies/nutella.jpg',
  },
]

function MenuPage() {
  return (
    <div className="menu-page">
      <Header />

      <main>
        <HeroSlider
          titulo="Nosso"
          destaque="cardápio."
          texto="Conheça nossos sabores e encontre seu novo favorito."
        />

        <section className="menu-catalog" id="catalogo">
          <Revelar>
            <div className="menu-catalog-heading">
              <h2>Todos os sabores</h2>
              <p>Preparados com carinho e muito chocolate.</p>
            </div>
          </Revelar>

          <div className="menu-grid">
            {products.map((product, i) => (
              <Revelar key={product.name} atraso={(i % 3) * 150}>
                <article className="menu-product">
                  <div className="menu-product-image">
                    <img src={product.image} alt={`Brownie de ${product.name}`} />
                  </div>

                  <div className="menu-product-info">
                    <small>{product.category}</small>
                    <h3>Brownie de {product.name}</h3>
                    <p>{product.description}</p>
                    <strong>{product.price}</strong>
                  </div>
                </article>
              </Revelar>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default MenuPage
