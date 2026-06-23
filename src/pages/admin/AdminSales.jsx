import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  createDailySale,
  deleteDailySale,
  fetchDailySales,
  updateDailySale,
} from '../../lib/adminSales'
import { formatPrice } from '../../lib/utils'
import SaleForm from '../../components/admin/SaleForm'
import LoadingSpinner from '../../components/LoadingSpinner'

function formatDate(dateStr) {
  return new Date(`${dateStr}T12:00:00`).toLocaleDateString('en-NP', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export default function AdminSales() {
  const [sales, setSales] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [mode, setMode] = useState('list')
  const [editing, setEditing] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(0)

  const loadSales = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const data = await fetchDailySales()
      setSales(data)
      return data
    } catch (err) {
      setError(err.message || 'Failed to load sales records.')
      return []
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadSales()
  }, [loadSales])

  const salesByDay = useMemo(() => {
    const byDate = new Map()
    for (const sale of sales) {
      const list = byDate.get(sale.sale_date) || []
      list.push(sale)
      byDate.set(sale.sale_date, list)
    }
    return [...byDate.entries()]
      .sort(([a], [b]) => b.localeCompare(a))
      .map(([date, daySales]) => ({
        date,
        sales: daySales,
        total: daySales.reduce((sum, s) => sum + Number(s.price), 0),
        count: daySales.length,
      }))
  }, [sales])

  useEffect(() => {
    if (page >= salesByDay.length && salesByDay.length > 0) {
      setPage(salesByDay.length - 1)
    }
  }, [page, salesByDay.length])

  const currentDay = salesByDay[page] ?? null

  const filtered = useMemo(() => {
    if (!currentDay) return []
    if (!search.trim()) return currentDay.sales
    const q = search.toLowerCase().trim()
    return currentDay.sales.filter(
      (sale) =>
        sale.item_name.toLowerCase().includes(q) ||
        (sale.given_to || '').toLowerCase().includes(q) ||
        (sale.notes || '').toLowerCase().includes(q)
    )
  }, [currentDay, search])

  function pageIndexForDate(records, dateStr) {
    const dates = [...new Set(records.map((s) => s.sale_date))].sort((a, b) => b.localeCompare(a))
    const idx = dates.indexOf(dateStr)
    return idx >= 0 ? idx : 0
  }

  function goToDate(records, dateStr) {
    setPage(pageIndexForDate(records, dateStr))
  }

  function showSuccess(msg) {
    setSuccess(msg)
    setTimeout(() => setSuccess(''), 3000)
  }

  function openAdd() {
    setEditing(null)
    setMode('form')
  }

  function openEdit(sale) {
    setEditing(sale)
    setMode('form')
  }

  function closeForm() {
    setEditing(null)
    setMode('list')
  }

  async function handleCreate(data) {
    setSubmitting(true)
    try {
      await createDailySale(data)
      const updated = await loadSales()
      goToDate(updated, data.sale_date)
      setSearch('')
      closeForm()
      showSuccess('Sale recorded!')
    } finally {
      setSubmitting(false)
    }
  }

  async function handleUpdate(data) {
    setSubmitting(true)
    try {
      await updateDailySale(editing.id, data)
      const updated = await loadSales()
      goToDate(updated, data.sale_date)
      closeForm()
      showSuccess('Sale record updated!')
    } finally {
      setSubmitting(false)
    }
  }

  async function handleDelete(sale) {
    if (!window.confirm(`Delete sale record for "${sale.item_name}"?`)) return
    try {
      await deleteDailySale(sale.id)
      await loadSales()
      showSuccess('Sale record deleted.')
    } catch (err) {
      setError(err.message || 'Failed to delete sale record.')
    }
  }

  if (mode === 'form') {
    return (
      <SaleForm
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
          <h1 className="text-2xl font-bold text-white">Daily Sales</h1>
          <p className="text-gray-500 text-sm mt-1">
            {salesByDay.length} day{salesByDay.length !== 1 ? 's' : ''} with sales
            {sales.length > 0 && ` · ${sales.length} total record${sales.length !== 1 ? 's' : ''}`}
          </p>
        </div>
        <button type="button" onClick={openAdd} className="btn-accent px-5 py-2.5 rounded-lg text-sm">
          + Record Sale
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
      ) : sales.length === 0 ? (
        <div className="card p-12 text-center">
          <p className="text-gray-400">No sales recorded yet.</p>
          <button type="button" onClick={openAdd} className="mt-4 text-accent hover:underline text-sm">
            Record your first sale
          </button>
        </div>
      ) : (
        <>
          <div className="card p-4 flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={() => setPage((p) => Math.min(p + 1, salesByDay.length - 1))}
              disabled={page >= salesByDay.length - 1}
              className="px-4 py-2 rounded-lg text-sm border border-surface-border text-gray-400 hover:border-accent hover:text-accent transition disabled:opacity-30 disabled:cursor-not-allowed"
            >
              ← Older Day
            </button>
            <div className="text-center">
              <p className="text-xs text-gray-500 uppercase tracking-wide">
                Page {page + 1} of {salesByDay.length}
              </p>
              <p className="text-white font-semibold mt-1">
                {currentDay && formatDate(currentDay.date)}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(p - 1, 0))}
              disabled={page <= 0}
              className="px-4 py-2 rounded-lg text-sm border border-surface-border text-gray-400 hover:border-accent hover:text-accent transition disabled:opacity-30 disabled:cursor-not-allowed"
            >
              Newer Day →
            </button>
          </div>

          {currentDay && (
            <div className="card p-5 border-accent/30 bg-accent-muted/30">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <p className="text-sm text-gray-400">Total sales for this day</p>
                  <p className="text-3xl font-bold text-accent mt-1">{formatPrice(currentDay.total)}</p>
                </div>
                <div className="text-sm text-gray-400 sm:text-right">
                  <p>{currentDay.count} sale{currentDay.count !== 1 ? 's' : ''} recorded</p>
                  {search.trim() && filtered.length !== currentDay.count && (
                    <p className="text-gray-500 mt-1">
                      Showing {filtered.length} matching search
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          <div className="card p-4">
            <div className="relative max-w-md">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search this day's sales..."
                className="input-field pl-10"
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="card p-12 text-center">
              <p className="text-gray-400">No sales match your search on this day.</p>
              <button
                type="button"
                onClick={() => setSearch('')}
                className="mt-4 text-accent hover:underline text-sm"
              >
                Clear search
              </button>
            </div>
          ) : (
            <div className="card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-surface-border text-left text-gray-500">
                      <th className="px-4 py-3 font-medium">Item</th>
                      <th className="px-4 py-3 font-medium">Price</th>
                      <th className="px-4 py-3 font-medium">Given To</th>
                      <th className="px-4 py-3 font-medium hidden lg:table-cell">Notes</th>
                      <th className="px-4 py-3 font-medium text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((sale) => (
                      <tr key={sale.id} className="border-b border-surface-border last:border-0 hover:bg-surface/50">
                        <td className="px-4 py-3 text-white font-medium">{sale.item_name}</td>
                        <td className="px-4 py-3 text-accent font-medium">{formatPrice(sale.price)}</td>
                        <td className="px-4 py-3 text-gray-300">{sale.given_to || '—'}</td>
                        <td className="px-4 py-3 text-gray-500 hidden lg:table-cell max-w-xs truncate">
                          {sale.notes || '—'}
                        </td>
                        <td className="px-4 py-3 text-right space-x-3 whitespace-nowrap">
                          <button type="button" onClick={() => openEdit(sale)} className="text-accent hover:underline">
                            Edit
                          </button>
                          <button type="button" onClick={() => handleDelete(sale)} className="text-red-400 hover:underline">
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
        </>
      )}
    </div>
  )
}
