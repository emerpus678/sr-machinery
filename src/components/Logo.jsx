import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'

export default function Logo({ className = 'h-16 w-16' }) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <Link to="/" className="flex items-center gap-3 shrink-0">
      <motion.img
        src="/logo.png"
        alt="SR Machinary Suppliers"
        className={`${className} object-contain`}
        whileHover={shouldReduceMotion ? {} : { scale: 1.06 }}
        transition={{ type: 'spring', stiffness: 400, damping: 18 }}
      />
    </Link>
  )
}
