import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import ProductCard from '../components/ProductCard'
import LoadingSpinner from '../components/LoadingSpinner'
import FadeIn from '../components/FadeIn'
import StaggerGrid, { StaggerItem } from '../components/StaggerGrid'
import { fetchProducts } from '../lib/products'
import { fadeUp } from '../lib/motion'

const categories = [
  {
    name: 'Construction',
    description: 'Excavators, loaders & more',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
    ),
  },
  {
    name: 'Agricultural',
    description: 'Tractors, harvesters & tools',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" />
    ),
  },
  {
    name: 'Industrial',
    description: 'Forklifts, CNC & fabrication',
    icon: (
      <>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </>
    ),
  },
  {
    name: 'Power Equipment',
    description: 'Generators & compressors',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
    ),
  },
  {
    name: 'Hand Tools',
    description: 'Wrenches, grinders & tool kits',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" />
    ),
  },
  {
    name: 'Other',
    description: 'PPE, accessories & supplies',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 10h16M4 14h16M4 18h16" />
    ),
  },
]

const heroStagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
}

export default function Home() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    fetchProducts()
      .then((data) => setProducts(data.slice(0, 6)))
      .catch(() => setError(true))
      .finally(() => setLoading(false))
  }, [])

  return (
    <>
      <section className="hero-gradient text-white border-b border-accent/10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <HeroContent />
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-12">
            <h2 className="section-heading">Featured Products</h2>
            <p className="text-gray-500 mt-3">Our latest machinery additions</p>
          </FadeIn>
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
          {!loading && !error && products.length === 0 && (
            <p className="text-center text-gray-500 py-12">No products yet. Check back soon.</p>
          )}
          {!loading && !error && products.length > 0 && (
            <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((p) => (
                <StaggerItem key={p.id}>
                  <ProductCard product={p} />
                </StaggerItem>
              ))}
            </StaggerGrid>
          )}
          <FadeIn className="text-center mt-12" delay={0.2}>
            {products.length > 0 && (
              <Link to="/products" className="inline-block btn-outline px-8 py-3 rounded-lg">
                View All Products
              </Link>
            )}
          </FadeIn>
        </div>
      </section>

      <section className="py-20 bg-surface-card border-y border-surface-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-12">
            <h2 className="section-heading">Product Categories</h2>
            <p className="text-gray-500 mt-3">Find the right equipment for your industry</p>
          </FadeIn>
          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat) => (
              <StaggerItem key={cat.name}>
                <CategoryCard cat={cat} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <FadeIn>
              <h2 className="section-heading">Built on Trust, Driven by Quality</h2>
              <p className="text-gray-400 mt-4 leading-relaxed">
                Founded in 2022, SR Machinary Suppliers provides reliable, high-quality machinery
                solutions to Nepali businesses at competitive prices — backed by expert service
                and dependable support.
              </p>
              <p className="text-gray-400 mt-4 leading-relaxed">
                Whether you&apos;re scaling a construction project, modernizing your farm, or upgrading factory
                operations, our team is here to help you find the right solution.
              </p>
              <Link to="/about" className="inline-block mt-6 text-accent font-semibold hover:underline">
                Learn More &rarr;
              </Link>
            </FadeIn>
            <FadeIn delay={0.15}>
              <div className="rounded-2xl h-80 overflow-hidden border border-accent/20">
                <img
                  src="https://images.unsplash.com/photo-1581147036320-c49c89fe7160?w=800&h=500&fit=crop"
                  alt="Hand tools and machinery at SR Machinary Suppliers"
                  className="w-full h-full object-cover"
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </>
  )
}

function HeroContent() {
  const shouldReduceMotion = useReducedMotion()

  if (shouldReduceMotion) {
    return (
      <div className="max-w-2xl">
        <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-4">
          Industrial Equipment Supplier
        </p>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight">
          Powering Industry with Precision
        </h1>
        <p className="mt-6 text-lg text-gray-400 leading-relaxed">
          Quality machinery for construction, agriculture, industry, and power generation.
          Trusted by businesses across Nepal since 2022.
        </p>
        <Link
          to="/products"
          className="inline-block mt-8 btn-accent px-8 py-3.5 rounded-lg text-lg shadow-accent"
        >
          Browse Products
        </Link>
      </div>
    )
  }

  return (
    <motion.div
      className="max-w-2xl"
      variants={heroStagger}
      initial="hidden"
      animate="visible"
    >
      <motion.p
        className="text-accent font-semibold text-sm uppercase tracking-widest mb-4"
        variants={fadeUp}
      >
        Industrial Equipment Supplier
      </motion.p>
      <motion.h1
        className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight"
        variants={fadeUp}
      >
        Powering Industry with Precision
      </motion.h1>
      <motion.p
        className="mt-6 text-lg text-gray-400 leading-relaxed"
        variants={fadeUp}
      >
        Quality machinery for construction, agriculture, industry, and power generation.
        Trusted by businesses across Nepal since 2022.
      </motion.p>
      <motion.div variants={fadeUp}>
        <Link
          to="/products"
          className="inline-block mt-8 btn-accent px-8 py-3.5 rounded-lg text-lg shadow-accent"
        >
          Browse Products
        </Link>
      </motion.div>
    </motion.div>
  )
}

function CategoryCard({ cat }) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div whileHover={shouldReduceMotion ? {} : { y: -4, scale: 1.02 }}>
      <Link
        to="/products"
        className="category-card block border-2 rounded-xl p-8 text-center hover:shadow-accent"
      >
        <div className="w-14 h-14 bg-accent-muted rounded-xl flex items-center justify-center mx-auto mb-4 border border-accent/20">
          <svg className="w-7 h-7 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {cat.icon}
          </svg>
        </div>
        <h3 className="font-bold text-lg text-white">{cat.name}</h3>
        <p className="text-gray-500 text-sm mt-2">{cat.description}</p>
      </Link>
    </motion.div>
  )
}
