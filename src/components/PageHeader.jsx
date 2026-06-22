import FadeIn from './FadeIn'

export default function PageHeader({ title, subtitle }) {
  return (
    <section className="bg-primary text-white py-16 border-b border-accent/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <h1 className="text-3xl sm:text-4xl font-bold">{title}</h1>
          {subtitle && <p className="text-gray-400 mt-3 text-lg">{subtitle}</p>}
        </FadeIn>
      </div>
    </section>
  )
}
