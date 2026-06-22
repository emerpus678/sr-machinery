import { useState } from 'react'
import FadeIn from '../components/FadeIn'
import PageHeader from '../components/PageHeader'

const contactInfo = [
  {
    title: 'Address',
    lines: ['Teku', 'Kathmandu, Nepal'],
    icon: (
      <>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </>
    ),
  },
  {
    title: 'Phone',
    lines: ['+977 1-4XXXXXX', '+977 98XXXXXXXX'],
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    ),
  },
  {
    title: 'Email',
    lines: ['sanjaykc888@gmail.com', 'supremekc678@gmail.com'],
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    ),
  },
  {
    title: 'Working Hours',
    lines: ['Sunday – Friday: 9:00 AM – 6:00 PM', 'Saturday: Closed'],
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    ),
  },
]

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      <PageHeader
        title="Contact Us"
        subtitle="We'd love to hear from you get a quote or ask a question"
      />

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <FadeIn>
            <div className="card p-8">
              <h2 className="text-2xl font-bold text-white mb-6">Send Us a Message</h2>

              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-1">Name</label>
                    <input type="text" id="name" name="name" required className="input-field" placeholder="Your full name" />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-1">Email</label>
                    <input type="email" id="email" name="email" required className="input-field" placeholder="you@example.com" />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-400 mb-1">Phone</label>
                    <input type="tel" id="phone" name="phone" className="input-field" placeholder="+977 98XXXXXXXX" />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-1">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      rows="5"
                      required
                      className="input-field resize-none"
                      placeholder="Tell us about your equipment needs..."
                    />
                  </div>
                  <button type="submit" className="w-full btn-accent py-3 rounded-lg">
                    Submit
                  </button>
                </form>
              ) : (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-accent-muted rounded-full flex items-center justify-center mx-auto mb-4 border border-accent/30">
                    <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-white">Message Sent!</h3>
                  <p className="text-gray-500 mt-2">Thank you for reaching out. We&apos;ll get back to you shortly.</p>
                </div>
              )}
            </div>
            </FadeIn>

            <FadeIn delay={0.15}>
            <div>
              <h2 className="text-2xl font-bold text-white mb-6">Get in Touch</h2>
              <div className="space-y-6">
                {contactInfo.map((item) => (
                  <div key={item.title} className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-accent-muted rounded-lg flex items-center justify-center flex-shrink-0 border border-accent/20">
                      <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        {item.icon}
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-white">{item.title}</h3>
                      {item.lines.map((line) => (
                        <p key={line} className="text-gray-500 text-sm mt-1">{line}</p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10 rounded-xl overflow-hidden border border-accent/20">
                <iframe
                  title="SR Machinary Suppliers Location"
                  src="https://maps.google.com/maps?q=27.6969287,85.3053738&z=17&ie=UTF8&output=embed"
                  width="100%"
                  height="300"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <a
                  href="https://maps.app.goo.gl/piua471Ms5GRKD1p8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-center py-3 text-sm font-medium text-accent bg-surface-card border-t border-surface-border hover:bg-accent-muted transition"
                >
                  Open in Google Maps
                </a>
              </div>
            </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </>
  )
}
