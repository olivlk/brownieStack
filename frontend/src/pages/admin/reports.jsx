import '../../styles/pagesStyle/reports.css'

import StatCard from '../../component/statCard'

function Reports() {
  return (
    <section className="page-content">
      <div className="page-heading">
        <div>
          <h2>Relatórios</h2>
          <p>Visão geral dos resultados da confeitaria.</p>
        </div>
      </div>

      <div className="stats-grid">
        <StatCard title="Faturamento" value="R$ 2.450,00" description="Valor demonstrativo" />
        <StatCard title="Pedidos concluídos" value="42" description="Dados demonstrativos" />
        <StatCard title="Ticket médio" value="R$ 51,04" description="Valor demonstrativo" />
        <StatCard title="Produto mais vendido" value="Brigadeiro" description="Dado demonstrativo" />
      </div>

      <div className="content-card">
        <h3>Resumo do período</h3>
        <p>Os gráficos e relatórios detalhados serão adicionados nesta área.</p>
      </div>
    </section>
  )
}

export default Reports
