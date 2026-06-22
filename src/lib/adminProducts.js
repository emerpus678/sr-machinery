import { db } from './supabase'

function requireDb() {
  if (!db) throw new Error('Supabase is not configured. Add your keys to .env')
}

export async function createProduct(product) {
  requireDb()
  const { data, error } = await db
    .from('products')
    .insert({
      name: product.name,
      category: product.category,
      price: product.price,
      description: product.description,
      image_url: product.image_url,
      specs: product.specs || {},
      stock_status: product.stock_status,
    })
    .select()
    .single()

  if (error) throw error
  return data
}

export async function updateProduct(id, product) {
  requireDb()
  const { data, error } = await db
    .from('products')
    .update({
      name: product.name,
      category: product.category,
      price: product.price,
      description: product.description,
      image_url: product.image_url,
      specs: product.specs || {},
      stock_status: product.stock_status,
    })
    .eq('id', id)
    .select()
    .single()

  if (error) throw error
  return data
}

export async function deleteProduct(id) {
  requireDb()
  const { error } = await db.from('products').delete().eq('id', id)
  if (error) throw error
}
