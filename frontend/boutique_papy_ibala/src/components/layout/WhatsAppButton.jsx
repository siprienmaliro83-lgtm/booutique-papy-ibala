function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/243972251991"
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-3 rounded-full bg-[#050505] px-5 py-4 text-sm font-semibold text-white shadow-[0_20px_40px_rgba(0,0,0,0.2)] transition hover:-translate-y-1 hover:bg-[#c8a96b] hover:text-[#050505]"
    >
      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#25D366] text-white">W</span>
      WhatsApp
    </a>
  )
}

export default WhatsAppButton
