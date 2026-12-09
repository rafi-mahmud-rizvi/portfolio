import {
  Award,
  BriefcaseBusiness,
  Download,
  Folder,
  GraduationCap,
  House,
  SlidersHorizontal,
  SquareLibrary,
  Sun,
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

export default function Navbar() {
  return (
    <header className="px-4 border-b border-slate-200 py-2">
      <NavigationMenu className="mx-auto max-w-6xl grid grid-cols-2 md:grid-cols-[1fr_4fr_1fr] gap-2">
        {/* *:bg-pink-300 */}
        <span className="text-base font-light">Rafi Mahmud</span>
        <div className="hidden md:flex justify-center">
          <div className="flex gap-2 justify-center items-center">
            <House />
            <SquareLibrary />
            <Folder />
            <BriefcaseBusiness />
            <GraduationCap />
          </div>
          <NavigationMenuList>
            <NavigationMenuItem>
              <House />
              {/* <NavigationMenuTrigger>
             
                </NavigationMenuTrigger> */}
              {/* <NavigationMenuContent>
                  <NavigationMenuLink>Link</NavigationMenuLink>
                </NavigationMenuContent> */}
            </NavigationMenuItem>
          </NavigationMenuList>
          {/* <Award /> */}
        </div>
        <div className="flex gap-1.5 justify-end items-center">
          <Button size={'icon-sm'} variant={'ghost'}>
            <Download />
          </Button>
          <Button size={'icon-sm'} variant={'ghost'}>
            <Sun />
          </Button>
          <Button
            size={'sm'}
            variant={'default'}
            className="font-light text-xs"
          >
            {/* <Sun className="stroke-1"  /> */}
            Contact me
          </Button>
        </div>
      </NavigationMenu>
    </header>
  )
}
