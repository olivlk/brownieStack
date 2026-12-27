import '../../styles/pagesStyle/inventory.css'

function Inventory() {
  const items = [
    { name: 'Chocolate em pó', quantity: '2 kg', status: 'Disponível' },
    { name: 'Leite condensado', quantity: '3 unidades', status: 'Disponível' },
    { name: 'Farinha de trigo', quantity: '500 g', status: 'Estoque baixo' },
    { name: 'Manteiga', quantity: '1 kg', status: 'Disponível' }
  ]

  return (
    <section className="page-content">
      <div className="page-heading">
        <div>
          <h2>Estoque</h2>
          <p>Acompanhe os ingredientes e materiais.</p>
        </div>
      </div>

      <div className="content-card">
        <h3>Controle de estoque</h3>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Ingrediente</th>
                <th>Quantidade</th>
                <th>Situação</th>
              </tr>
            </thead>

            <tbody>
              {items.map((item, index) => (
                <tr key={index}>
                  <td>{item.name}</td>
                  <td>{item.quantity}</td>
                  <td>
                    <span className={item.status === 'Disponível' ? 'status success' : 'status warning'}>
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

export default Inventory
