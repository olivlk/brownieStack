import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom'

// Components
import Navbar from './component/navbar'
import Header from './component/header'
import Footer from './component/footer'

// Public Pages
import ClientPage from './pages/home'
import MenuPage from './pages/menuPage'
import Corujao from './pages/corujao'
import Sobre from './pages/sobre'


// Admin Pages
import AdmLogin from './pages/admin/admLogin'
import Dashboard from './pages/admin/dashboard'
import Products from './pages/admin/products'
import Inventory from './pages/admin/inventory'
import Reports from './pages/admin/reports'

// Other Pages
import Orders from './pages/admin/orders'
import Customers from './pages/admin/customers'

const adminRoutes = [
  { path: '/dashboard', title: 'Dashboard', subtitle: 'Visão geral da sua confeitaria', Page: Dashboard },
  { path: '/products', title: 'Produtos', subtitle: 'Gerencie seus brownies', Page: Products },
  { path: '/inventory', title: 'Estoque', subtitle: 'Controle seus ingredientes', Page: Inventory },
  { path: '/orders', title: 'Pedidos', subtitle: 'Acompanhe suas vendas', Page: Orders },
  { path: '/customers', title: 'Clientes', subtitle: 'Gerencie seus clientes', Page: Customers },
  { path: '/reports', title: 'Relatórios', subtitle: 'Acompanhe seus resultados', Page: Reports }
]

function AdminLayout({ title, subtitle }) {
  return (
    <div className="app-layout">
      <Navbar />

      <div className="main-content">
        <Header title={title} subtitle={subtitle} />

        <main className="page-content">
          <Outlet />
        </main>

        <Footer />
      </div>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ClientPage />} />
        <Route path="/login" element={<AdmLogin />} />
        <Route path="/cardapio" element={<MenuPage />} />
        <Route path="/corujao" element={<Corujao />} />
        <Route path='/sobre' element={<Sobre />} />

        {adminRoutes.map(({ path, title, subtitle, Page }) => (
          <Route
            key={path}
            element={<AdminLayout title={title} subtitle={subtitle} />}
          >
            <Route path={path} element={<Page />} />
          </Route>
        ))}

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
