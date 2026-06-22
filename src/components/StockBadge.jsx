export default function StockBadge({ status }) {
  if (status === 'in_stock') {
    return (
      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-accent-muted text-accent border border-accent/40">
        In Stock
      </span>
    )
  }

  return (
    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-red-900/40 text-red-400 border border-red-800">
      Out of Stock
    </span>
  )
}
