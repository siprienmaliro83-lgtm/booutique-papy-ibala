function LoadingSpinner({ label = 'Chargement en cours...' }) {
  return (
    <div className="flex min-h-[240px] flex-col items-center justify-center gap-4 text-center">
      <div className="h-12 w-12 animate-spin rounded-full border-2 border-[#c8a96b]/30 border-t-[#c8a96b]" />
      <p className="text-sm uppercase tracking-[0.3em] text-black/60">{label}</p>
    </div>
  )
}

export default LoadingSpinner
