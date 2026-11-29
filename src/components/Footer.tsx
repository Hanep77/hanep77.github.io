export default function Footer() {
  return (
    <footer className="border-t border-zinc-800 bg-zinc-900 text-sm text-zinc-400">
      <div className="max-w-screen-md mx-auto px-4 sm:px-0 py-8 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p>© {new Date().getFullYear()} Yudis Sutisna. All rights reserved.</p>
        <a href="#home" className="transition-colors hover:text-green-400">Back to top ↑</a>
      </div>
    </footer>
  )
}
