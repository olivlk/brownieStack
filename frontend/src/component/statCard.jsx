import '../styles/components/statCard.css'
function StatCard({ title, value, description }) {
  return (
    <div className="stat-card">
      <span>{title}</span>
      <h3>{value}</h3>
      <p>{description}</p>
    </div>
  )
}

export default StatCard
