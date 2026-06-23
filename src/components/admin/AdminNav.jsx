import { NavLink } from 'react-router-dom'
import { ADMIN_BASE_PATH } from '../../lib/adminConfig'

const links = [
  { to: ADMIN_BASE_PATH, label: 'Website Products', end: true },
  { to: `${ADMIN_BASE_PATH}/stock`, label: 'Stock Records', end: false },
  { to: `${ADMIN_BASE_PATH}/sales`, label: 'Daily Sales', end: false },
  { to: `${ADMIN_BASE_PATH}/vat`, label: 'VAT Calculator', end: false },
]

export default function AdminNav() {
  return (
    <nav className="flex flex-wrap gap-2 mb-8 border-b border-surface-border pb-4">
      {links.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          end={link.end}
          className={({ isActive }) =>
            `px-4 py-2 rounded-lg text-sm font-medium border transition ${
              isActive
                ? 'bg-accent text-primary border-accent'
                : 'border-surface-border text-gray-400 hover:border-accent hover:text-accent'
            }`
          }
        >
          {link.label}
        </NavLink>
      ))}
    </nav>
  )
}
