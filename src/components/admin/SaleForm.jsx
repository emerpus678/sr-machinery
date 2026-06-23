import { useEffect, useState } from 'react'

function todayISO() {
  return new Date().toISOString().slice(0, 10)
}

const defaultForm = {
  item_name: '',
  price: '',
  given_to: '',
  sale_date: todayISO(),
  notes: '',
}

export default function SaleForm({ initial, onSubmit, onCancel, submitting }) {
  const [form, setForm] = useState(defaultForm)
  const [error, setError] = useState('')

  useEffect(() => {
    if (initial) {
      setForm({
        item_name: initial.item_name || '',
        price: String(initial.price ?? ''),
        given_to: initial.given_to || '',
        sale_date: initial.sale_date || todayISO(),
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

    if (!form.item_name.trim()) {
      setError('Item name is required.')
      return
    }
    if (!form.price || Number(form.price) < 0) {
      setError('Enter a valid price.')
      return
    }
    if (!form.sale_date) {
      setError('Sale date is required.')
      return
    }

    try {
      await onSubmit({
        item_name: form.item_name.trim(),
        price: Number(form.price),
        given_to: form.given_to.trim(),
        sale_date: form.sale_date,
        notes: form.notes.trim(),
      })
    } catch (err) {
      setError(err.message || 'Failed to save sale record.')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-white">
          {initial ? 'Edit Sale Record' : 'Record Sale'}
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
            value={form.item_name}
            onChange={(e) => updateField('item_name', e.target.value)}
            className="input-field"
            placeholder="Pruning Shear HPS0601"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-400 mb-1">Price (NPR) *</label>
          <input
            type="number"
            min="0"
            step="1"
            value={form.price}
            onChange={(e) => updateField('price', e.target.value)}
            className="input-field"
            placeholder="600"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-400 mb-1">Given To (Shop / Customer)</label>
          <input
            type="text"
            value={form.given_to}
            onChange={(e) => updateField('given_to', e.target.value)}
            className="input-field"
            placeholder="Optional — ABC Hardware Store"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-400 mb-1">Sale Date *</label>
          <input
            type="date"
            value={form.sale_date}
            onChange={(e) => updateField('sale_date', e.target.value)}
            className="input-field"
            required
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-400 mb-1">Notes</label>
          <textarea
            rows="3"
            value={form.notes}
            onChange={(e) => updateField('notes', e.target.value)}
            className="input-field resize-none"
            placeholder="Payment method, quantity sold..."
          />
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="btn-accent px-6 py-2.5 rounded-lg disabled:opacity-50"
        >
          {submitting ? 'Saving...' : initial ? 'Update Sale' : 'Add Sale'}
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
