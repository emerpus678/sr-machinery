import { db } from './supabase'

export const CATEGORIES = [
  'Construction',
  'Agricultural',
  'Industrial',
  'Power Equipment',
  'Hand Tools',
  'Other',
]

function requireDb() {
  if (!db) throw new Error('Supabase is not configured. Add your keys to .env')
}

/** Only list products saved via admin (must have name + uploaded image). */
function publishedProducts(products) {
  return (products ?? []).filter((p) => p.name?.trim() && p.image_url?.trim())
}

export async function fetchProducts() {
  requireDb()
  const { data, error } = await db
    .from('products')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) throw error
  return publishedProducts(data)
}

export async function fetchProductById(id) {
  requireDb()
  const { data, error } = await db
    .from('products')
    .select('*')
    .eq('id', id)
    .single()

  if (error) throw error
  return data
}
