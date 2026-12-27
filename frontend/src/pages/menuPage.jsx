import '../styles/pagesStyle/menuPage.css'
import { Link } from 'react-router-dom'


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
      <header className="menu-header">
        <Link to="/" className="client-logo">
          brownieStack<span>/&gt;</span>
        </Link>

        <Link to="/" className="back-home">
          ← Voltar para início
        </Link>
      </header>

      <main>
        <section className="menu-hero">
          <span>FEITO PARA ADOÇAR SEU DIA</span>
          <h1>Nosso cardápio.</h1>
          <p>
            Conheça nossos sabores e encontre seu novo favorito.
          </p>
        </section>

        <section className="menu-catalog">
          <div className="menu-catalog-heading">
            <h2>Todos os sabores</h2>
            <p>Preparados com carinho e muito chocolate.</p>
          </div>

          <div className="menu-grid">
            {products.map((product) => (
              <article className="menu-product" key={product.name}>
                <div className="menu-product-image">
                  <img
                    src={product.image}
                    alt={`Brownie de ${product.name}`}
                  />
                </div>

                <div className="menu-product-info">
                  <small>{product.category}</small>
                  <h3>Brownie de {product.name}</h3>
                  <p>{product.description}</p>
                  <strong>{product.price}</strong>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}

export default MenuPage
