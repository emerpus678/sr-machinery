import { useEffect, useState } from 'react'
import { CATEGORIES } from '../../lib/products'
import { uploadProductImage, validateImageFile } from '../../lib/storage'

const emptySpec = () => ({ id: crypto.randomUUID(), key: '', value: '' })

const defaultForm = {
  name: '',
  category: CATEGORIES[0],
  price: '',
  description: '',
  stock_status: 'in_stock',
}

function specsToRows(specs = {}) {
  const entries = Object.entries(specs)
  if (entries.length === 0) return [emptySpec()]
  return entries.map(([key, value]) => ({
    id: crypto.randomUUID(),
    key,
    value: String(value),
  }))
}

function rowsToSpecs(rows) {
  return rows.reduce((acc, row) => {
    if (row.key.trim()) acc[row.key.trim()] = row.value.trim()
    return acc
  }, {})
}

export default function ProductForm({ initial, onSubmit, onCancel, submitting }) {
  const [form, setForm] = useState(defaultForm)
  const [specRows, setSpecRows] = useState([emptySpec()])
  const [error, setError] = useState('')
  const [imageFile, setImageFile] = useState(null)
  const [previewUrl, setPreviewUrl] = useState('')
  const [uploading, setUploading] = useState(false)

  useEffect(() => {
    if (initial) {
      setForm({
        name: initial.name || '',
        category: initial.category || CATEGORIES[0],
        price: String(initial.price ?? ''),
        description: initial.description || '',
        stock_status: initial.stock_status || 'in_stock',
      })
      setSpecRows(specsToRows(initial.specs))
      setPreviewUrl(initial.image_url || '')
      setImageFile(null)
    }
  }, [initial])

  useEffect(() => {
    return () => {
      if (previewUrl.startsWith('blob:')) URL.revokeObjectURL(previewUrl)
    }
  }, [previewUrl])

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  function updateSpec(id, field, value) {
    setSpecRows((rows) =>
      rows.map((row) => (row.id === id ? { ...row, [field]: value } : row))
    )
  }

  function addSpecRow() {
    setSpecRows((rows) => [...rows, emptySpec()])
  }

  function removeSpecRow(id) {
    setSpecRows((rows) => (rows.length > 1 ? rows.filter((r) => r.id !== id) : rows))
  }

  function handleImageChange(e) {
    const file = e.target.files?.[0]
    if (!file) return

    const validationError = validateImageFile(file)
    if (validationError) {
      setError(validationError)
      e.target.value = ''
      return
    }

    setError('')
    setImageFile(file)

    if (previewUrl.startsWith('blob:')) URL.revokeObjectURL(previewUrl)
    setPreviewUrl(URL.createObjectURL(file))
  }

  function removeImage() {
    setImageFile(null)
    if (previewUrl.startsWith('blob:')) URL.revokeObjectURL(previewUrl)
    setPreviewUrl('')
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')

    if (!form.name.trim()) {
      setError('Product name is required.')
      return
    }
    if (!form.price || Number(form.price) <= 0) {
      setError('Enter a valid price.')
      return
    }

    let imageUrl = initial?.image_url || ''

    if (imageFile) {
      setUploading(true)
      try {
        imageUrl = await uploadProductImage(imageFile)
      } catch (err) {
        setError(err.message || 'Failed to upload image.')
        setUploading(false)
        return
      }
      setUploading(false)
    }

    if (!imageUrl) {
      setError('Please upload a product photo.')
      return
    }

    try {
      await onSubmit({
        name: form.name.trim(),
        category: form.category,
        price: Number(form.price),
        description: form.description.trim(),
        image_url: imageUrl,
        stock_status: form.stock_status,
        specs: rowsToSpecs(specRows),
      })
    } catch (err) {
      setError(err.message || 'Failed to save product.')
    }
  }

  const busy = submitting || uploading

  return (
    <form onSubmit={handleSubmit} className="card p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-white">
          {initial ? 'Edit Product' : 'Add New Product'}
        </h2>
        <button
          type="button"
          onClick={onCancel}
          className="text-sm text-gray-400 hover:text-accent"
        >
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
          <label className="block text-sm font-medium text-gray-400 mb-1">Product Name *</label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => updateField('name', e.target.value)}
            className="input-field"
            placeholder="Hydraulic Excavator X200"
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
          <label className="block text-sm font-medium text-gray-400 mb-1">Price (NPR) *</label>
          <input
            type="number"
            min="0"
            step="1"
            value={form.price}
            onChange={(e) => updateField('price', e.target.value)}
            className="input-field"
            placeholder="4500000"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-400 mb-1">Stock Status</label>
          <select
            value={form.stock_status}
            onChange={(e) => updateField('stock_status', e.target.value)}
            className="input-field"
          >
            <option value="in_stock">In Stock</option>
            <option value="out_of_stock">Out of Stock</option>
          </select>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-400 mb-1">
            Product Photo *
          </label>
          <div className="border-2 border-dashed border-surface-border rounded-xl p-6 hover:border-accent/50 transition">
            {previewUrl ? (
              <div className="space-y-4">
                <img
                  src={previewUrl}
                  alt="Preview"
                  className="h-48 w-full max-w-md object-cover rounded-lg border border-surface-border mx-auto"
                />
                <div className="flex flex-wrap gap-3 justify-center">
                  <label className="btn-accent px-4 py-2 rounded-lg text-sm cursor-pointer">
                    Change Photo
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/gif"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={removeImage}
                    className="px-4 py-2 rounded-lg text-sm border border-surface-border text-gray-400 hover:border-red-500 hover:text-red-400 transition"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ) : (
              <label className="flex flex-col items-center cursor-pointer py-6">
                <svg className="w-12 h-12 text-gray-600 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span className="text-accent font-medium text-sm">Click to upload photo</span>
                <span className="text-gray-500 text-xs mt-1">JPG, PNG, WebP or GIF — max 5MB</span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>
            )}
          </div>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-400 mb-1">Description</label>
          <textarea
            rows="4"
            value={form.description}
            onChange={(e) => updateField('description', e.target.value)}
            className="input-field resize-none"
            placeholder="Full product description..."
          />
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-3">
          <label className="text-sm font-medium text-gray-400">Specifications</label>
          <button
            type="button"
            onClick={addSpecRow}
            className="text-sm text-accent hover:underline"
          >
            + Add Spec
          </button>
        </div>
        <div className="space-y-2">
          {specRows.map((row) => (
            <div key={row.id} className="flex gap-2">
              <input
                type="text"
                value={row.key}
                onChange={(e) => updateSpec(row.id, 'key', e.target.value)}
                className="input-field flex-1"
                placeholder="e.g. Engine Power"
              />
              <input
                type="text"
                value={row.value}
                onChange={(e) => updateSpec(row.id, 'value', e.target.value)}
                className="input-field flex-1"
                placeholder="e.g. 120 HP"
              />
              <button
                type="button"
                onClick={() => removeSpecRow(row.id)}
                className="px-3 text-gray-500 hover:text-red-400"
                aria-label="Remove spec"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={busy}
          className="btn-accent px-6 py-2.5 rounded-lg disabled:opacity-50"
        >
          {uploading ? 'Uploading photo...' : submitting ? 'Saving...' : initial ? 'Update Product' : 'Add Product'}
        </button>
        <button
          type="button"
          onClick={onCancel}
          disabled={busy}
          className="px-6 py-2.5 rounded-lg border border-surface-border text-gray-400 hover:border-accent hover:text-accent transition disabled:opacity-50"
        >
          Cancel
        </button>
      </div>
    </form>
  )
}
