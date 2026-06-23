import { db } from './supabase'

function requireDb() {
  if (!db) throw new Error('Supabase is not configured. Add your keys to .env')
}

export async function fetchStockItems() {
  requireDb()
  const { data, error } = await db
    .from('stock_items')
    .select('*')
    .order('name', { ascending: true })

  if (error) throw error
  return data ?? []
}

export async function createStockItem(item) {
  requireDb()
  const { data, error } = await db
    .from('stock_items')
    .insert({
      name: item.name,
      category: item.category,
      quantity: item.quantity,
      unit_price: item.unit_price ?? null,
      notes: item.notes || null,
      updated_at: new Date().toISOString(),
    })
    .select()
    .single()

  if (error) throw error
  return data
}

export async function updateStockItem(id, item) {
  requireDb()
  const { data, error } = await db
    .from('stock_items')
    .update({
      name: item.name,
      category: item.category,
      quantity: item.quantity,
      unit_price: item.unit_price ?? null,
      notes: item.notes || null,
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)
    .select()
    .single()

  if (error) throw error
  return data
}

export async function deleteStockItem(id) {
  requireDb()
  const { error } = await db.from('stock_items').delete().eq('id', id)
  if (error) throw error
}
