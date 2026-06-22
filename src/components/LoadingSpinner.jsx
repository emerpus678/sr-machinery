export default function LoadingSpinner({ className = 'py-16' }) {
  return (
    <div className={`flex justify-center col-span-full ${className}`}>
      <div className="spinner" />
    </div>
  )
}
