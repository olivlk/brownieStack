import '../../styles/pagesStyle/products.css'

import ProductCard from '../../component/productCard'
import Button from '../../component/button'

function Products() {
  const products = [
    { id: 1, name: 'Brownie Tradicional', category: 'Clássico', price: 8, stock: 25 },
    { id: 2, name: 'Brownie Brigadeiro', category: 'Recheado', price: 12, stock: 18 },
    { id: 3, name: 'Brownie de Ninho', category: 'Recheado', price: 12, stock: 14 },
    { id: 4, name: 'Brownie Ovomaltine', category: 'Especial', price: 13, stock: 10 },
    { id: 5, name: 'Brownie Nutella', category: 'Especial', price: 14, stock: 8 }
  ]

  return (
    <section className="page-content">
      <div className="page-heading">
        <div>
          <h2>Produtos</h2>
          <p>Gerencie os produtos da sua confeitaria.</p>
        </div>

        <Button onClick={() => alert('Cadastro de produtos será implementado depois.')}>
          + Novo produto
        </Button>
      </div>

      <div className="products-grid">
        {products.map(product => (
          <ProductCard key={product.id} {...product} />
        ))}
      </div>
    </section>
  )
}

export default Products
