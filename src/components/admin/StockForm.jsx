import { useEffect, useState } from 'react'
import { CATEGORIES } from '../../lib/products'

const defaultForm = {
  name: '',
  category: CATEGORIES[0],
  quantity: '',
  unit_price: '',
  notes: '',
}

export default function StockForm({ initial, onSubmit, onCancel, submitting }) {
  const [form, setForm] = useState(defaultForm)
  const [error, setError] = useState('')

  useEffect(() => {
    if (initial) {
      setForm({
        name: initial.name || '',
        category: initial.category || CATEGORIES[0],
        quantity: String(initial.quantity ?? ''),
        unit_price: initial.unit_price != null ? String(initial.unit_price) : '',
        notes: initial.notes || '',
      })
    }
  }, [initial])

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')

    if (!form.name.trim()) {
      setError('Item name is required.')
      return
    }
    if (form.quantity === '' || Number(form.quantity) < 0) {
      setError('Enter a valid quantity (0 or more).')
      return
    }

    try {
      await onSubmit({
        name: form.name.trim(),
        category: form.category,
        quantity: Number(form.quantity),
        unit_price: form.unit_price ? Number(form.unit_price) : null,
        notes: form.notes.trim(),
      })
    } catch (err) {
      setError(err.message || 'Failed to save stock item.')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-white">
          {initial ? 'Edit Stock Item' : 'Add Stock Item'}
        </h2>
        <button type="button" onClick={onCancel} className="text-sm text-gray-400 hover:text-accent">
          Cancel
        </button>
      </div>

      {error && (
        <p className="text-red-400 text-sm bg-red-900/20 border border-red-800 rounded-lg px-4 py-3">
          {error}
        </p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-400 mb-1">Item Name *</label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => updateField('name', e.target.value)}
            className="input-field"
            placeholder="Hydraulic Pump HP-200"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-400 mb-1">Category *</label>
          <select
            value={form.category}
            onChange={(e) => updateField('category', e.target.value)}
            className="input-field"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-400 mb-1">Quantity in Stock *</label>
          <input
            type="number"
            min="0"
            step="1"
            value={form.quantity}
            onChange={(e) => updateField('quantity', e.target.value)}
            className="input-field"
            placeholder="10"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-400 mb-1">Unit Price (NPR)</label>
          <input
            type="number"
            min="0"
            step="1"
            value={form.unit_price}
            onChange={(e) => updateField('unit_price', e.target.value)}
            className="input-field"
            placeholder="Optional"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-400 mb-1">Notes</label>
          <textarea
            rows="3"
            value={form.notes}
            onChange={(e) => updateField('notes', e.target.value)}
            className="input-field resize-none"
            placeholder="Supplier, location, condition..."
          />
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="btn-accent px-6 py-2.5 rounded-lg disabled:opacity-50"
        >
          {submitting ? 'Saving...' : initial ? 'Update Item' : 'Add Item'}
        </button>
        <button
          type="button"
          onClick={onCancel}
          disabled={submitting}
          className="px-6 py-2.5 rounded-lg border border-surface-border text-gray-400 hover:border-accent hover:text-accent transition disabled:opacity-50"
        >
          Cancel
        </button>
      </div>
    </form>
  )
}
