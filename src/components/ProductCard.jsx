import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { formatPrice, PLACEHOLDER_IMAGE } from '../lib/utils'

export default function ProductCard({ product }) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.article
      className="product-card rounded-xl shadow-md overflow-hidden flex flex-col"
      whileHover={shouldReduceMotion ? {} : { y: -6, transition: { duration: 0.2 } }}
    >
      <div className="relative h-48 overflow-hidden bg-surface">
        <motion.img
          src={product.image_url}
          alt={product.name}
          className="w-full h-full object-cover"
          loading="lazy"
          whileHover={shouldReduceMotion ? {} : { scale: 1.05 }}
          transition={{ duration: 0.4 }}
          onError={(e) => {
            e.target.src = PLACEHOLDER_IMAGE
          }}
        />
      </div>
      <div className="p-5 flex flex-col flex-1">
        <span className="text-xs font-semibold text-accent uppercase tracking-wide">
          {product.category}
        </span>
        <h3 className="font-bold text-lg text-white mt-1">{product.name}</h3>
        <p className="text-accent font-bold text-xl mt-2">{formatPrice(product.price)}</p>
        <p className="text-gray-500 text-sm mt-2 line-clamp-2 flex-1">
          {product.description || ''}
        </p>
        <Link
          to={`/product/${product.id}`}
          className="inline-block mt-4 text-center btn-accent px-4 py-2.5 rounded-lg font-medium"
        >
          View Details
        </Link>
      </div>
    </motion.article>
  )
}
