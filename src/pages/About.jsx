import { Link } from 'react-router-dom'
import FadeIn from '../components/FadeIn'
import PageHeader from '../components/PageHeader'
import StaggerGrid, { StaggerItem } from '../components/StaggerGrid'

const reasons = [
  {
    title: 'Quality',
    description: 'Partnered with top global manufacturers for proven, durable equipment.',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
    ),
  },
  {
    title: 'Experience',
    description: 'Industry knowledge and hands-on expertise serving clients across Nepal.',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    ),
  },
  {
    title: 'Service',
    description: 'Dedicated support team with spare parts and maintenance services.',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
    ),
  },
  {
    title: 'Price',
    description: 'Competitive pricing with flexible financing options available.',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    ),
  },
]

export default function About() {
  return (
    <>
      <PageHeader
        title="About SR Machinary Suppliers"
        subtitle="Powering Nepal's industries since 2022"
      />

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <FadeIn>
              <h2 className="section-heading">Our Story</h2>
              <p className="text-gray-400 mt-4 leading-relaxed">
                Founded in 2022, SR Machinary Suppliers started with a clear vision: to provide reliable,
                high-quality machinery solutions to Nepali businesses at competitive prices.
              </p>
              <p className="text-gray-400 mt-4 leading-relaxed">
                Since our establishment, we have been committed to supplying construction, agricultural,
                industrial, and power equipment to contractors, farmers, factories, and organizations
                across Nepal. With a focus on quality, customer satisfaction, and dependable service,
                we aim to support the growth and development of businesses nationwide.
              </p>
            </FadeIn>
            <FadeIn delay={0.15}>
              <div className="rounded-2xl h-80 overflow-hidden border border-accent/20">
              <img
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&h=500&fit=crop"
                alt="Heavy construction machinery supplied by SR Machinary"
                className="w-full h-full object-cover"
              />
            </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="py-20 bg-surface-card border-y border-surface-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <h2 className="section-heading">Our Mission</h2>
          <p className="text-gray-400 mt-6 text-lg leading-relaxed">
            To empower Nepal&apos;s industries with precision-engineered machinery, exceptional after-sales service,
            and honest pricing — helping our clients build, grow, and thrive.
          </p>
          </FadeIn>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-12">
            <h2 className="section-heading">Why Choose Us</h2>
            <p className="text-gray-500 mt-3">What sets SR Machinary Suppliers apart</p>
          </FadeIn>
          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {reasons.map((item) => (
              <StaggerItem key={item.title}>
              <div className="card p-8 text-center h-full">
                <div className="w-14 h-14 bg-accent-muted rounded-xl flex items-center justify-center mx-auto mb-4 border border-accent/20">
                  <svg className="w-7 h-7 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {item.icon}
                  </svg>
                </div>
                <h3 className="font-bold text-lg text-white">{item.title}</h3>
                <p className="text-gray-500 text-sm mt-2">{item.description}</p>
              </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <h2 className="section-heading">Ready to Get Started?</h2>
          <p className="text-gray-400 mt-4">
            Browse our product catalog or reach out to our team for a personalized consultation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
            <Link to="/products" className="inline-block btn-accent px-8 py-3 rounded-lg">
              Browse Products
            </Link>
            <Link to="/contact" className="inline-block btn-outline px-8 py-3 rounded-lg">
              Contact Us
            </Link>
          </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
