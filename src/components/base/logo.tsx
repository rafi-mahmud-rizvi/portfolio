import { Link } from '@tanstack/react-router'
import { Terminal } from 'lucide-react'

export default function Logo() {
  return (
    <Link
      to="/"
      className="text-base font-medium text-slate-500! capitalize tracking-tight flex items-center gap-2 hover:text-slate-700! transition-colors"
    >
      <Terminal />
      {/* rafi mahmud */}
    </Link>
  )
}
