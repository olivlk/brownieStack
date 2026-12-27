import '../../styles/pagesStyle/customers.css'

function Customers() {
  const customers = [
    { name: 'Maria Silva', email: 'maria@email.com', orders: 8 },
    { name: 'João Santos', email: 'joao@email.com', orders: 5 },
    { name: 'Ana Costa', email: 'ana@email.com', orders: 12 },
    { name: 'Pedro Lima', email: 'pedro@email.com', orders: 3 }
  ]

  return (
    <section className="page-content">
      <div className="page-heading">
        <div>
          <h2>Clientes</h2>
          <p>Gerencie os clientes da sua confeitaria.</p>
        </div>
      </div>

      <div className="content-card">
        <h3>Lista de clientes</h3>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Nome</th>
                <th>E-mail</th>
                <th>Pedidos realizados</th>
              </tr>
            </thead>

            <tbody>
              {customers.map((customer, index) => (
                <tr key={index}>
                  <td>{customer.name}</td>
                  <td>{customer.email}</td>
                  <td>{customer.orders}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

export default Customers
