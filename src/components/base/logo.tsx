import { Link } from '@tanstack/react-router'
import { Terminal } from 'lucide-react'

export default function Logo() {
  return (
    <Link
      to="/"
      activeOptions={{ exact: true }}
      className="text-base font-medium capitalize tracking-tight flex items-center gap-2 transition-colors"
      activeProps={{ className: 'text-foreground' }}
      inactiveProps={{
        className: 'text-muted-foreground hover:text-foreground',
      }}
    >
      <Terminal />
      {/* rafi mahmud */}
    </Link>
  )
}
