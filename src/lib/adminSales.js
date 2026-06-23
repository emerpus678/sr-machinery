import { db } from './supabase'

function requireDb() {
  if (!db) throw new Error('Supabase is not configured. Add your keys to .env')
}

export async function fetchDailySales() {
  requireDb()
  const { data, error } = await db
    .from('daily_sales')
    .select('*')
    .order('sale_date', { ascending: false })
    .order('created_at', { ascending: false })

  if (error) throw error
  return data ?? []
}

export async function createDailySale(sale) {
  requireDb()
  const { data, error } = await db
    .from('daily_sales')
    .insert({
      item_name: sale.item_name,
      price: sale.price,
      given_to: sale.given_to?.trim() ?? '',
      sale_date: sale.sale_date,
      notes: sale.notes || null,
    })
    .select()
    .single()

  if (error) throw error
  return data
}

export async function updateDailySale(id, sale) {
  requireDb()
  const { data, error } = await db
    .from('daily_sales')
    .update({
      item_name: sale.item_name,
      price: sale.price,
      given_to: sale.given_to?.trim() ?? '',
      sale_date: sale.sale_date,
      notes: sale.notes || null,
    })
    .eq('id', id)
    .select()
    .single()

  if (error) throw error
  return data
}

export async function deleteDailySale(id) {
  requireDb()
  const { error } = await db.from('daily_sales').delete().eq('id', id)
  if (error) throw error
}
