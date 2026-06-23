import { useEffect, useMemo, useState } from 'react'
import { fetchStockItems } from '../../lib/adminStock'
import LoadingSpinner from '../../components/LoadingSpinner'
import { formatPrice } from '../../lib/utils'

const VAT_RATE = 0.13

export default function AdminVatCalculator() {
  const [items, setItems] = useState([])
  const [selectedId, setSelectedId] = useState('')
  const [search, setSearch] = useState('')
  const [quantity, setQuantity] = useState('1')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadItems() {
      setLoading(true)
      setError('')
      try {
        const data = await fetchStockItems()
        const pricedItems = data.filter((item) => item.unit_price != null)
        setItems(pricedItems)
        if (pricedItems.length > 0) {
          setSelectedId(pricedItems[0].id)
          setSearch(pricedItems[0].name)
        }
      } catch (err) {
        setError(err.message || 'Failed to load stock items.')
      } finally {
        setLoading(false)
      }
    }

    loadItems()
  }, [])

  const selectedItem = useMemo(
    () => items.find((item) => item.id === selectedId) ?? null,
    [items, selectedId]
  )

  const filteredItems = useMemo(() => {
    const q = search.toLowerCase().trim()
    if (!q) return items.slice(0, 8)
    return items
      .filter((item) => item.name.toLowerCase().includes(q))
      .slice(0, 8)
  }, [items, search])

  const qty = Math.max(0, Number(quantity) || 0)
  const unitPrice = Number(selectedItem?.unit_price || 0)
  const baseAmount = unitPrice * qty
  const vatAmount = baseAmount * VAT_RATE
  const totalAmount = baseAmount + vatAmount

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">VAT Calculator</h1>
        <p className="text-gray-500 text-sm mt-1">
          Choose a stock item, enter quantity, and calculate a 13% VAT bill.
        </p>
      </div>

      {error && (
        <p className="text-red-400 text-sm bg-red-900/20 border border-red-800 rounded-lg px-4 py-3">
          {error}
        </p>
      )}

      {loading ? (
        <LoadingSpinner className="py-20" />
      ) : items.length === 0 ? (
        <div className="card p-12 text-center">
          <p className="text-gray-400">No stock items with unit prices found.</p>
          <p className="text-gray-500 text-sm mt-2">
            Add a unit price to your stock items first, then use the VAT calculator.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <div className="card p-6 space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1">Search and Choose Item</label>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="input-field"
                placeholder="Search stock item by name..."
              />
              <div className="mt-3 rounded-lg border border-surface-border overflow-hidden">
                {filteredItems.length === 0 ? (
                  <p className="px-4 py-3 text-sm text-gray-500">No matching items found.</p>
                ) : (
                  filteredItems.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setSelectedId(item.id)
                        setSearch(item.name)
                      }}
                      className={`w-full text-left px-4 py-3 text-sm border-b border-surface-border last:border-b-0 transition ${
                        selectedId === item.id
                          ? 'bg-accent-muted text-white'
                          : 'text-gray-300 hover:bg-surface/60'
                      }`}
                    >
                      {item.name}
                    </button>
                  ))
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Unit Price</label>
                <div className="input-field bg-surface/60 text-white">
                  {selectedItem ? formatPrice(selectedItem.unit_price) : '—'}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Available Stock</label>
                <div className="input-field bg-surface/60 text-white">
                  {selectedItem ? `${selectedItem.quantity} unit${selectedItem.quantity !== 1 ? 's' : ''}` : '—'}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1">Quantity</label>
              <input
                type="number"
                min="0"
                step="1"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className="input-field"
                placeholder="1"
              />
            </div>
          </div>

          <div className="card p-6 space-y-5">
            <h2 className="text-xl font-bold text-white">Bill Summary</h2>

            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between border-b border-surface-border pb-3">
                <span className="text-gray-400">Base Amount</span>
                <span className="text-white font-medium">{formatPrice(baseAmount)}</span>
              </div>

              <div className="flex items-center justify-between border-b border-surface-border pb-3">
                <span className="text-gray-400">VAT (13%)</span>
                <span className="text-white font-medium">{formatPrice(vatAmount)}</span>
              </div>

              <div className="flex items-center justify-between pt-2">
                <span className="text-white font-semibold">Total Bill</span>
                <span className="text-accent text-2xl font-bold">{formatPrice(totalAmount)}</span>
              </div>
            </div>

            {selectedItem && (
              <div className="rounded-lg border border-accent/20 bg-accent-muted/20 p-4 text-sm">
                <p className="text-gray-400">Selected item</p>
                <p className="text-white font-medium mt-1">{selectedItem.name}</p>
                <p className="text-gray-500 mt-2">
                  {qty} × {formatPrice(unitPrice)} = {formatPrice(baseAmount)}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
