// Secret admin URL — change VITE_ADMIN_PATH in .env to your own private path
const segment = (import.meta.env.VITE_ADMIN_PATH || 'sr-machinary-7k2p9x')
  .replace(/^\/+|\/+$/g, '')

export const ADMIN_BASE_PATH = `/${segment}`
export const ADMIN_LOGIN_PATH = `/${segment}/login`

export function isAdminPath(pathname) {
  return pathname === ADMIN_BASE_PATH || pathname.startsWith(`${ADMIN_BASE_PATH}/`)
}

export function isLegacyAdminPath(pathname) {
  return pathname === '/admin' || pathname.startsWith('/admin/')
}
