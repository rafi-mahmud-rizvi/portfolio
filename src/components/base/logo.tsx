import { Link } from '@tanstack/react-router'
import { Terminal } from 'lucide-react'

export default function Logo() {
  return (
    <Link
      to="/"
      className="text-base font-medium text-muted-foreground capitalize tracking-tight flex items-center gap-2 hover:text-foreground transition-colors"
    >
      <Terminal />
      {/* rafi mahmud */}
    </Link>
  )
}
