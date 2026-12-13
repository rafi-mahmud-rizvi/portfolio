import {
  Award,
  BriefcaseBusiness,
  Download,
  Folder,
  GraduationCap,
  House,
  SlidersHorizontal,
  SquareLibrary,
} from 'lucide-react'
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
  return (
    <header className="px-4 border-b border-border py-2 sticky top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-sm">
      <NavigationMenu className="mx-auto max-w-6xl grid grid-cols-2 md:grid-cols-[1fr_4fr_1fr] gap-2">
        {/* *:bg-pink-300 */}
        <Logo />
        <NavigationMenuList className="hidden md:flex justify-center items-center gap-6">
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
                className="font-light text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {item.label}
              </Link>
            </NavigationMenuItem>
          ))}
        </NavigationMenuList>
        <div className="flex gap-1.5 justify-end items-center">
          <Button size={'icon-sm'} variant={'ghost'}>
            <Download />
          </Button>
          <ThemeToggle />
          <Button
            asChild
            size={'sm'}
            variant={'default'}
            className="font-light text-xs"
          >
            <Link to="/contact">Contact me</Link>
          </Button>
        </div>
      </NavigationMenu>
    </header>
  )
}
