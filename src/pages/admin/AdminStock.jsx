import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  createStockItem,
  deleteStockItem,
  fetchStockItems,
  updateStockItem,
} from '../../lib/adminStock'
import { CATEGORIES } from '../../lib/products'
import { formatPrice } from '../../lib/utils'
import StockForm from '../../components/admin/StockForm'
import LoadingSpinner from '../../components/LoadingSpinner'

const STOCK_FILTERS = ['All', 'Low Stock', ...CATEGORIES]

export default function AdminStock() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [mode, setMode] = useState('list')
  const [editing, setEditing] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')

  const loadItems = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const data = await fetchStockItems()
      setItems(data)
    } catch (err) {
      setError(err.message || 'Failed to load stock records.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadItems()
  }, [loadItems])

  const filtered = useMemo(() => {
    let result = items
    if (filter === 'Low Stock') {
      result = result.filter((item) => item.quantity <= 5)
    } else if (filter !== 'All') {
      result = result.filter((item) => item.category === filter)
    }
    if (search.trim()) {
      const q = search.toLowerCase().trim()
      result = result.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          (item.notes || '').toLowerCase().includes(q)
      )
    }
    return result
  }, [items, filter, search])

  const totalUnits = useMemo(
    () => filtered.reduce((sum, item) => sum + item.quantity, 0),
    [filtered]
  )

  function showSuccess(msg) {
    setSuccess(msg)
    setTimeout(() => setSuccess(''), 3000)
  }

  function openAdd() {
    setEditing(null)
    setMode('form')
  }

  function openEdit(item) {
    setEditing(item)
    setMode('form')
  }

  function closeForm() {
    setEditing(null)
    setMode('list')
  }

  async function handleCreate(data) {
    setSubmitting(true)
    try {
      await createStockItem(data)
      await loadItems()
      closeForm()
      showSuccess('Stock item added!')
    } finally {
      setSubmitting(false)
    }
  }

  async function handleUpdate(data) {
    setSubmitting(true)
    try {
      await updateStockItem(editing.id, data)
      await loadItems()
      closeForm()
      showSuccess('Stock item updated!')
    } finally {
      setSubmitting(false)
    }
  }

  async function handleDelete(item) {
    if (!window.confirm(`Remove "${item.name}" from stock records?`)) return
    try {
      await deleteStockItem(item.id)
      await loadItems()
      showSuccess('Stock item removed.')
    } catch (err) {
      setError(err.message || 'Failed to delete stock item.')
    }
  }

  if (mode === 'form') {
    return (
      <StockForm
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
          <h1 className="text-2xl font-bold text-white">Stock Records</h1>
          <p className="text-gray-500 text-sm mt-1">
            {items.length} item{items.length !== 1 ? 's' : ''} tracked
            {filtered.length !== items.length && ` · ${filtered.length} shown`}
            {filtered.length > 0 && ` · ${totalUnits} units`}
          </p>
        </div>
        <button type="button" onClick={openAdd} className="btn-accent px-5 py-2.5 rounded-lg text-sm">
          + Add Stock Item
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

      <div className="card p-4 space-y-4">
        <div className="flex flex-col lg:flex-row gap-4 lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-md">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by item name or notes..."
              className="input-field pl-10"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {STOCK_FILTERS.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setFilter(opt)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition ${
                  filter === opt
                    ? 'bg-accent text-primary border-accent'
                    : 'border-surface-border text-gray-400 hover:border-accent hover:text-accent'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      </div>

      {loading ? (
        <LoadingSpinner className="py-20" />
      ) : items.length === 0 ? (
        <div className="card p-12 text-center">
          <p className="text-gray-400">No stock items yet.</p>
          <button type="button" onClick={openAdd} className="mt-4 text-accent hover:underline text-sm">
            Add your first stock item
          </button>
        </div>
      ) : filtered.length === 0 ? (
        <div className="card p-12 text-center">
          <p className="text-gray-400">No items match your search or filter.</p>
          <button
            type="button"
            onClick={() => { setSearch(''); setFilter('All') }}
            className="mt-4 text-accent hover:underline text-sm"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-surface-border text-left text-gray-500">
                  <th className="px-4 py-3 font-medium">Item</th>
                  <th className="px-4 py-3 font-medium hidden md:table-cell">Category</th>
                  <th className="px-4 py-3 font-medium">Qty</th>
                  <th className="px-4 py-3 font-medium hidden sm:table-cell">Unit Price</th>
                  <th className="px-4 py-3 font-medium hidden lg:table-cell">Notes</th>
                  <th className="px-4 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((item) => (
                  <tr key={item.id} className="border-b border-surface-border last:border-0 hover:bg-surface/50">
                    <td className="px-4 py-3 text-white font-medium">{item.name}</td>
                    <td className="px-4 py-3 text-gray-400 hidden md:table-cell">{item.category}</td>
                    <td className="px-4 py-3">
                      <span className={`font-semibold ${
                        item.quantity <= 5 ? 'text-amber-400' : 'text-accent'
                      }`}>
                        {item.quantity}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-gray-400 hidden sm:table-cell">
                      {item.unit_price != null ? formatPrice(item.unit_price) : '—'}
                    </td>
                    <td className="px-4 py-3 text-gray-500 hidden lg:table-cell max-w-xs truncate">
                      {item.notes || '—'}
                    </td>
                    <td className="px-4 py-3 text-right space-x-3 whitespace-nowrap">
                      <button type="button" onClick={() => openEdit(item)} className="text-accent hover:underline">
                        Edit
                      </button>
                      <button type="button" onClick={() => handleDelete(item)} className="text-red-400 hover:underline">
                        Remove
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
