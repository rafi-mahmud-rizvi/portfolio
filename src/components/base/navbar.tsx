import { useState } from 'react'
import {
  Award,
  BriefcaseBusiness,
  Download,
  Folder,
  GraduationCap,
  House,
  Loader2,
  Menu,
  SlidersHorizontal,
  SquareLibrary,
} from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu'
import { Button } from '../ui/button'
import Logo from './logo'
import ThemeToggle from './theme-toggle'
import { type LinkOptions, Link } from '@tanstack/react-router'
type TNavigationMenuItem = {
  label: string
  href: LinkOptions
}
const navigationMenuItems: TNavigationMenuItem[] = [
  {
    label: 'Skills',
    href: { to: '/skills' },
  },
  {
    label: 'Projects',
    href: { to: '/projects' },
  },
  {
    label: 'Education',
    href: { to: '/education' },
  },
  {
    label: 'Experience',
    href: { to: '/experience' },
  },
]
export default function Navbar() {
  const [isDownloading, setIsDownloading] = useState(false)

  async function handleDownloadCv() {
    if (isDownloading) return
    setIsDownloading(true)
    const cvUrl = '/rafi-mahmud-rizvi-cv.pdf'
    const fileName = 'Rafi-Mahmud-Rizvi-CV.pdf'
    try {
      const [response] = await Promise.all([
        fetch(cvUrl),
        new Promise((resolve) => setTimeout(resolve, 600)),
      ])
      const contentType = response.headers.get('content-type') ?? ''
      if (!response.ok || contentType.includes('text/html')) {
        throw new Error('Failed to fetch CV')
      }
      const buffer = await response.arrayBuffer()
      const blob = new Blob([buffer], { type: 'application/pdf' })
      const objectUrl = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = objectUrl
      link.download = fileName
      link.style.display = 'none'
      document.body.appendChild(link)
      link.click()
      // Defer cleanup so Chrome's download manager finishes reading the blob URL before revocation.
      setTimeout(() => {
        link.remove()
        URL.revokeObjectURL(objectUrl)
      }, 60_000)
    } catch {
      const link = document.createElement('a')
      link.href = cvUrl
      link.download = fileName
      link.style.display = 'none'
      document.body.appendChild(link)
      link.click()
      setTimeout(() => link.remove(), 1000)
    } finally {
      setIsDownloading(false)
    }
  }

  return (
    <header className="px-4 border-b border-border py-2 sticky top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-sm">
      <NavigationMenu className="mx-auto w-full max-w-6xl flex items-center justify-between md:grid md:grid-cols-[1fr_4fr_1fr] gap-2">
        {/* *:bg-pink-300 */}
        <Logo />
        <div className="hidden md:flex justify-center items-center">
          <NavigationMenuList className="flex justify-center items-center gap-6">
            {/* <NavigationMenuItem>
            <Link to="/skills" className="font-light text-sm">
              Skills
            </Link>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <Link to="/projects" className="font-light text-sm">
              Projects
            </Link>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <Link to="/education" className="font-light text-sm">
              Education
            </Link>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <Link to="/experience" className="font-light text-sm">
              Experience
            </Link>
          </NavigationMenuItem> */}
            {navigationMenuItems.map((item) => (
              <NavigationMenuItem key={item.label}>
                <Link
                  to={item.href.to}
                  activeOptions={{ exact: false }}
                  className="rounded-md px-3 py-1.5 text-sm transition-colors"
                  activeProps={{
                    className: 'bg-secondary text-foreground font-medium',
                  }}
                  inactiveProps={{
                    className:
                      'text-muted-foreground font-light hover:text-foreground hover:bg-secondary/60',
                  }}
                >
                  {item.label}
                </Link>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </div>
        <div className="flex gap-1.5 justify-end items-center">
          <ThemeToggle />
          <Button
            type="button"
            size={'icon-sm'}
            variant={'ghost'}
            onClick={handleDownloadCv}
            disabled={isDownloading}
            aria-label={isDownloading ? 'Downloading CV' : 'Download CV'}
            title="Download CV"
            className="cursor-pointer"
          >
            {isDownloading ? (
              <Loader2 className="animate-spin" />
            ) : (
              <Download />
            )}
          </Button>
          <Button
            asChild
            size={'sm'}
            variant={'default'}
            className="hidden sm:inline-flex font-light text-xs"
          >
            <Link
              to="/contact"
              activeOptions={{ exact: true }}
              activeProps={{
                className:
                  'ring-2 ring-ring ring-offset-2 ring-offset-background font-medium',
              }}
            >
              Contact me
            </Link>
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                type="button"
                size={'icon-sm'}
                variant={'ghost'}
                className="md:hidden cursor-pointer"
                aria-label="Open navigation menu"
              >
                <Menu />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-52">
              <DropdownMenuItem asChild>
                <Link
                  to="/"
                  activeOptions={{ exact: true }}
                  className="w-full cursor-pointer"
                  activeProps={{
                    className: 'bg-secondary text-foreground font-medium',
                  }}
                >
                  Home
                </Link>
              </DropdownMenuItem>
              {navigationMenuItems.map((item) => (
                <DropdownMenuItem key={item.label} asChild>
                  <Link
                    to={item.href.to}
                    activeOptions={{ exact: false }}
                    className="w-full cursor-pointer"
                    activeProps={{
                      className: 'bg-secondary text-foreground font-medium',
                    }}
                  >
                    {item.label}
                  </Link>
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link
                  to="/contact"
                  activeOptions={{ exact: true }}
                  className="w-full cursor-pointer"
                  activeProps={{
                    className: 'bg-secondary text-foreground font-medium',
                  }}
                >
                  Contact me
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </NavigationMenu>
    </header>
  )
}
