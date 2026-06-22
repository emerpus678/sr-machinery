import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import LoadingSpinner from '../components/LoadingSpinner'
import StockBadge from '../components/StockBadge'
import FadeIn from '../components/FadeIn'
import { fetchProductById } from '../lib/products'
import { formatPrice, PLACEHOLDER_IMAGE_LARGE } from '../lib/utils'

export default function ProductDetail() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    if (!id) {
      setError(true)
      setLoading(false)
      return
    }

    fetchProductById(id)
      .then(setProduct)
      .catch(() => setError(true))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) {
    return (
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <LoadingSpinner className="py-20" />
        </div>
      </section>
    )
  }

  if (error || !product) {
    return (
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
          <p className="text-red-400 text-lg font-medium">
            {!id ? 'No product ID provided.' : 'Product not found.'}
          </p>
          <Link to="/products" className="inline-block mt-4 text-accent hover:underline font-medium">
            Browse all products
          </Link>
        </div>
      </section>
    )
  }

  const specs = product.specs || {}

  return (
    <>
      <div className="bg-surface-card border-b border-surface-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="text-sm text-gray-500">
            <Link to="/" className="hover:text-accent">Home</Link>
            <span className="mx-2">/</span>
            <Link to="/products" className="hover:text-accent">Products</Link>
            <span className="mx-2">/</span>
            <span className="text-white font-medium">Details</span>
          </nav>
        </div>
      </div>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <FadeIn>
              <motion.div
                className="card overflow-hidden"
                whileHover={shouldReduceMotion ? {} : { scale: 1.01 }}
                transition={{ duration: 0.3 }}
              >
                <img
                  src={product.image_url}
                  alt={product.name}
                  className="w-full h-80 lg:h-[28rem] object-cover"
                  onError={(e) => {
                    e.target.src = PLACEHOLDER_IMAGE_LARGE
                  }}
                />
              </motion.div>
            </FadeIn>
            <FadeIn delay={0.15}>
              <div>
                <span className="inline-block text-xs font-semibold text-accent uppercase tracking-wide bg-accent-muted px-3 py-1 rounded-full border border-accent/30">
                  {product.category}
                </span>
                <h1 className="text-3xl lg:text-4xl font-bold text-white mt-3">{product.name}</h1>
                <p className="text-3xl font-bold text-accent mt-4">{formatPrice(product.price)}</p>
                <div className="mt-4">
                  <StockBadge status={product.stock_status} />
                </div>
                <p className="text-gray-400 mt-6 leading-relaxed">{product.description || ''}</p>
                <Link
                  to="/contact"
                  className="inline-block mt-8 btn-accent px-8 py-3 rounded-lg text-lg"
                >
                  Contact to Order
                </Link>
              </div>
            </FadeIn>
          </div>

          {Object.keys(specs).length > 0 && (
            <FadeIn delay={0.2}>
            <div className="mt-12 card overflow-hidden">
              <h2 className="text-xl font-bold text-white px-6 py-4 border-b border-surface-border">
                Specifications
              </h2>
              <table className="specs-table w-full">
                <tbody>
                  {Object.entries(specs).map(([key, val]) => (
                    <tr key={key}>
                      <th className="w-1/3">{key}</th>
                      <td>{val}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            </FadeIn>
          )}
        </div>
      </section>
    </>
  )
}
