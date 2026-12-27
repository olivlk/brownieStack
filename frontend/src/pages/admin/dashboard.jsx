import '../../styles/pagesStyle/dashboard.css'

import StatCard from '../../component/statCard'

function Dashboard() {
  return (
    <section className="page-content">
      <div className="page-heading">
        <div>
          <h2>Visão geral</h2>
          <p>Acompanhe o desempenho da sua confeitaria.</p>
        </div>
      </div>

      <div className="stats-grid">
        <StatCard
          title="Vendas do mês"
          value="R$ 2.450,00"
          description="Dados demonstrativos"
        />

        <StatCard
          title="Pedidos"
          value="48"
          description="Pedidos demonstrativos"
        />

        <StatCard
          title="Produtos"
          value="12"
          description="Produtos cadastrados"
        />

        <StatCard
          title="Estoque baixo"
          value="03"
          description="Itens para verificar"
        />
      </div>

      <div className="dashboard-grid">
        <div className="content-card">
          <h3>Visão de vendas</h3>
          <p>Desempenho das vendas durante o mês.</p>

          <div className="chart-placeholder">
            <span>Gráfico de vendas</span>
            <div className="chart-bars">
              {[35, 55, 40, 75, 60, 90, 65].map((height, i) => (
                <div key={i} style={{ height: `${height}%` }} />
              ))}
            </div>
            <div className="chart-labels">
              <span>Seg</span><span>Ter</span><span>Qua</span>
              <span>Qui</span><span>Sex</span><span>Sáb</span><span>Dom</span>
            </div>
          </div>
        </div>

        <div className="content-card">
          <h3>Pedidos recentes</h3>
          <p>Últimos pedidos registrados.</p>

          <div className="recent-order">
            <span>#001</span>
            <strong>Maria Silva</strong>
            <small>R$ 45,00</small>
          </div>

          <div className="recent-order">
            <span>#002</span>
            <strong>João Santos</strong>
            <small>R$ 32,00</small>
          </div>

          <div className="recent-order">
            <span>#003</span>
            <strong>Ana Costa</strong>
            <small>R$ 58,00</small>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Dashboard
