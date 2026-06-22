import { useCallback, useEffect, useState } from 'react'
import { createProduct, deleteProduct, updateProduct } from '../../lib/adminProducts'
import { fetchProducts } from '../../lib/products'
import { formatPrice } from '../../lib/utils'
import ProductForm from '../../components/admin/ProductForm'
import LoadingSpinner from '../../components/LoadingSpinner'

export default function AdminDashboard() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [mode, setMode] = useState('list')
  const [editing, setEditing] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState('')

  const loadProducts = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const data = await fetchProducts()
      setProducts(data)
    } catch (err) {
      setError(err.message || 'Failed to load products.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadProducts()
  }, [loadProducts])

  function showSuccess(msg) {
    setSuccess(msg)
    setTimeout(() => setSuccess(''), 3000)
  }

  function openAdd() {
    setEditing(null)
    setMode('form')
  }

  function openEdit(product) {
    setEditing(product)
    setMode('form')
  }

  function closeForm() {
    setEditing(null)
    setMode('list')
  }

  async function handleCreate(data) {
    setSubmitting(true)
    try {
      await createProduct(data)
      await loadProducts()
      closeForm()
      showSuccess('Product added successfully!')
    } finally {
      setSubmitting(false)
    }
  }

  async function handleUpdate(data) {
    setSubmitting(true)
    try {
      await updateProduct(editing.id, data)
      await loadProducts()
      closeForm()
      showSuccess('Product updated successfully!')
    } finally {
      setSubmitting(false)
    }
  }

  async function handleDelete(product) {
    if (!window.confirm(`Delete "${product.name}"? This cannot be undone.`)) return

    try {
      await deleteProduct(product.id)
      await loadProducts()
      showSuccess('Product deleted.')
    } catch (err) {
      setError(err.message || 'Failed to delete product.')
    }
  }

  if (mode === 'form') {
    return (
      <ProductForm
        initial={editing}
        onSubmit={editing ? handleUpdate : handleCreate}
        onCancel={closeForm}
        submitting={submitting}
      />
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Products</h1>
          <p className="text-gray-500 text-sm mt-1">
            {products.length} product{products.length !== 1 ? 's' : ''} — changes appear on the public site
          </p>
        </div>
        <button
          type="button"
          onClick={openAdd}
          className="btn-accent px-5 py-2.5 rounded-lg text-sm"
        >
          + Add Product
        </button>
      </div>

      {success && (
        <p className="text-accent text-sm bg-accent-muted border border-accent/30 rounded-lg px-4 py-3">
          {success}
        </p>
      )}

      {error && (
        <p className="text-red-400 text-sm bg-red-900/20 border border-red-800 rounded-lg px-4 py-3">
          {error}
        </p>
      )}

      {loading ? (
        <LoadingSpinner className="py-20" />
      ) : products.length === 0 ? (
        <div className="card p-12 text-center">
          <p className="text-gray-400">No products yet.</p>
          <button
            type="button"
            onClick={openAdd}
            className="mt-4 text-accent hover:underline text-sm"
          >
            Add your first product
          </button>
        </div>
      ) : (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-surface-border text-left text-gray-500">
                  <th className="px-4 py-3 font-medium">Product</th>
                  <th className="px-4 py-3 font-medium hidden md:table-cell">Category</th>
                  <th className="px-4 py-3 font-medium">Price</th>
                  <th className="px-4 py-3 font-medium hidden sm:table-cell">Stock</th>
                  <th className="px-4 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id} className="border-b border-surface-border last:border-0 hover:bg-surface/50">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        {product.image_url && (
                          <img
                            src={product.image_url}
                            alt=""
                            className="w-10 h-10 rounded object-cover bg-surface border border-surface-border hidden sm:block"
                          />
                        )}
                        <span className="text-white font-medium">{product.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-400 hidden md:table-cell">{product.category}</td>
                    <td className="px-4 py-3 text-accent font-medium">{formatPrice(product.price)}</td>
                    <td className="px-4 py-3 hidden sm:table-cell">
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        product.stock_status === 'in_stock'
                          ? 'bg-accent-muted text-accent'
                          : 'bg-red-900/30 text-red-400'
                      }`}>
                        {product.stock_status === 'in_stock' ? 'In Stock' : 'Out of Stock'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right space-x-3 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => openEdit(product)}
                        className="text-accent hover:underline"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(product)}
                        className="text-red-400 hover:underline"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
