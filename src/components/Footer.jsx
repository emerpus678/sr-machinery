import { Link } from 'react-router-dom'
import Logo from './Logo'

export default function Footer() {
  return (
    <footer className="bg-primary text-gray-400 border-t border-accent/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <Logo className="h-20 w-20 mb-4" />
            <p className="text-sm leading-relaxed">
              Your trusted partner for construction, agricultural, industrial, and power equipment across Nepal.
            </p>
          </div>
          <div>
            <h4 className="text-accent font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-accent transition">Home</Link></li>
              <li><Link to="/products" className="hover:text-accent transition">Products</Link></li>
              <li><Link to="/about" className="hover:text-accent transition">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-accent transition">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-accent font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li>Teku, Kathmandu</li>
              <li>+977 1-4XXXXXX</li>
              <li>sanjaykc888@gmail.com</li>
              <li>Sun – Fri: 9:00 AM – 6:00 PM</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-neutral-800 mt-12 pt-8 text-center text-sm">
          <p>&copy; 2026 SR Machinary Suppliers. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
