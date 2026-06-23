import { BrowserRouter, Navigate, Routes, Route } from 'react-router-dom'
import { SpeedInsights } from '@vercel/speed-insights/react'
import Layout from './components/Layout'
import ProtectedRoute from './components/admin/ProtectedRoute'
import AdminLayout from './components/admin/AdminLayout'
import { ADMIN_BASE_PATH, ADMIN_LOGIN_PATH } from './lib/adminConfig'
import Home from './pages/Home'
import Products from './pages/Products'
import ProductDetail from './pages/ProductDetail'
import About from './pages/About'
import Contact from './pages/Contact'
import AdminLogin from './pages/admin/AdminLogin'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminStock from './pages/admin/AdminStock'
import AdminSales from './pages/admin/AdminSales'
import AdminVatCalculator from './pages/admin/AdminVatCalculator'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="products" element={<Products />} />
          <Route path="product/:id" element={<ProductDetail />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
        </Route>

        {/* Block public /admin URL — redirect to home */}
        <Route path="/admin" element={<Navigate to="/" replace />} />
        <Route path="/admin/*" element={<Navigate to="/" replace />} />

        {/* Secret admin routes (path from VITE_ADMIN_PATH in .env) */}
        <Route path={ADMIN_LOGIN_PATH} element={<AdminLogin />} />
        <Route path={`${ADMIN_LOGIN_PATH}/`} element={<Navigate to={ADMIN_LOGIN_PATH} replace />} />
        <Route
          path={ADMIN_BASE_PATH}
          element={(
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          )}
        >
          <Route index element={<AdminDashboard />} />
          <Route path="stock" element={<AdminStock />} />
          <Route path="sales" element={<AdminSales />} />
          <Route path="vat" element={<AdminVatCalculator />} />
        </Route>
        <Route path={`${ADMIN_BASE_PATH}/`} element={<Navigate to={ADMIN_BASE_PATH} replace />} />
      </Routes>
      <SpeedInsights />
    </BrowserRouter>
  )
}
