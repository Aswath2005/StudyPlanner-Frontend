'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { 
  LayoutDashboard, 
  BookOpen, 
  Calendar, 
  BarChart3, 
  FileText,
  Settings
} from 'lucide-react'
import { motion } from 'framer-motion'

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/subjects', label: 'Subjects', icon: BookOpen },
  { href: '/timetable/generate', label: 'Generate Timetable', icon: Calendar },
  { href: '/timetable/editor', label: 'Edit Timetable', icon: Settings },
  { href: '/progress', label: 'Progress', icon: BarChart3 },
  { href: '/notes/upload', label: 'Notes & Summary', icon: FileText },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <motion.aside
      initial={{ x: -300 }}
      animate={{ x: 0 }}
      className="hidden md:flex flex-col w-64 border-r bg-muted/40 min-h-[calc(100vh-4rem)]"
    >
      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-300 group relative overflow-hidden",
                isActive
                  ? "bg-gradient-to-r from-primary to-primary/90 text-primary-foreground shadow-lg scale-105"
                  : "hover:bg-accent hover:text-accent-foreground hover:scale-102 hover:shadow-md"
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-gradient-to-r from-primary to-primary/90 rounded-lg"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <Icon className={cn(
                "h-5 w-5 relative z-10 transition-transform duration-300",
                isActive ? "" : "group-hover:scale-110"
              )} />
              <span className="font-medium relative z-10">{item.label}</span>
            </Link>
          )
        })}
      </nav>
    </motion.aside>
  )
}
