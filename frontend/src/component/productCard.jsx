import '../styles/components/productCard.css'

function ProductCard({ name, description, category, className = '', oculto = false }) {
  return (
    <article className={`featured-card ${className}`} aria-hidden={oculto}>
      <div className="featured-card-image">
        <span>{name}</span>
      </div>

      <div className="featured-card-info">
        <small>{category}</small>
        <h3>{name}</h3>
        <p>{description}</p>
      </div>
    </article>
  )
}

export default ProductCard
