import { useEffect, useMemo, useState } from 'react'
import ProductCard from '../components/ProductCard'
import LoadingSpinner from '../components/LoadingSpinner'
import PageHeader from '../components/PageHeader'
import StaggerGrid, { StaggerItem } from '../components/StaggerGrid'
import { CATEGORIES, fetchProducts } from '../lib/products'

export default function Products() {
  const [allProducts, setAllProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')

  const categoryOptions = useMemo(() => {
    const used = new Set(allProducts.map((p) => p.category))
    return ['All', ...CATEGORIES.filter((cat) => used.has(cat))]
  }, [allProducts])

  useEffect(() => {
    fetchProducts()
      .then(setAllProducts)
      .catch(() => setError(true))
      .finally(() => setLoading(false))
  }, [])

  const filtered = useMemo(() => {
    let result = allProducts
    if (category !== 'All') {
      result = result.filter((p) => p.category === category)
    }
    if (search.trim()) {
      const q = search.toLowerCase().trim()
      result = result.filter((p) => p.name.toLowerCase().includes(q))
    }
    return result
  }, [allProducts, category, search])

  const clearFilters = () => {
    setCategory('All')
    setSearch('')
  }

  return (
    <>
      <PageHeader
        title="Our Products"
        subtitle="Browse our full range of industrial machinery"
      />

      <section className="py-8 bg-surface-card border-b border-surface-border sticky top-20 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <div className="relative w-full sm:max-w-md">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products by name..."
                className="input-field pl-10"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {categoryOptions.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium border transition ${
                    category === cat
                      ? 'bg-accent text-primary border-accent'
                      : 'border-surface-border text-gray-400 hover:border-accent hover:text-accent'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading && <LoadingSpinner />}
          {error && (
            <div className="text-center py-16">
              <p className="text-red-400 text-lg font-medium">Failed to load products.</p>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="mt-4 text-accent hover:underline text-sm font-medium"
              >
                Retry
              </button>
            </div>
          )}
          {!loading && !error && allProducts.length === 0 && (
            <div className="text-center py-16">
              <p className="text-gray-500 text-lg">No products available yet.</p>
              <p className="text-gray-600 text-sm mt-2">Products added in the admin panel will appear here.</p>
            </div>
          )}
          {!loading && !error && allProducts.length > 0 && filtered.length === 0 && (
            <div className="text-center py-16">
              <p className="text-gray-500 text-lg">No products match your search.</p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-4 text-accent hover:underline text-sm font-medium"
              >
                Clear filters
              </button>
            </div>
          )}
          {!loading && !error && filtered.length > 0 && (
            <StaggerGrid
              key={`${category}-${search}`}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filtered.map((p) => (
                <StaggerItem key={p.id}>
                  <ProductCard product={p} />
                </StaggerItem>
              ))}
            </StaggerGrid>
          )}
        </div>
      </section>
    </>
  )
}
