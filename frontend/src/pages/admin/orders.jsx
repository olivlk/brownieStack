import '../../styles/pagesStyle/orders.css'

function Orders() {
  const orders = [
    { id: '#001', customer: 'Maria Silva', date: '24/12/2026', value: 'R$ 45,00', status: 'Concluído' },
    { id: '#002', customer: 'João Santos', date: '24/12/2026', value: 'R$ 32,00', status: 'Pendente' },
    { id: '#003', customer: 'Ana Costa', date: '23/12/2026', value: 'R$ 58,00', status: 'Em preparo' }
  ]

  return (
    <section className="page-content">
      <div className="page-heading">
        <div>
          <h2>Pedidos</h2>
          <p>Acompanhe os pedidos dos seus clientes.</p>
        </div>
      </div>

      <div className="content-card">
        <h3>Todos os pedidos</h3>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Código</th>
                <th>Cliente</th>
                <th>Data</th>
                <th>Valor</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {orders.map(order => (
                <tr key={order.id}>
                  <td>{order.id}</td>
                  <td>{order.customer}</td>
                  <td>{order.date}</td>
                  <td>{order.value}</td>
                  <td><span className="status success">{order.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

export default Orders
