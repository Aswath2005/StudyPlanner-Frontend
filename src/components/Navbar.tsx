'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { useAppStore } from '@/store/useAppStore'
import { BookOpen, LogOut, User } from 'lucide-react'
import { motion } from 'framer-motion'
import { Logo } from '@/components/Logo'

export default function Navbar() {
  const pathname = usePathname()
  const router = useRouter()
  const { user, logout } = useAppStore()

  const handleLogout = () => {
    logout()
    router.push('/auth/login')
  }

  const isAuthPage = pathname?.startsWith('/auth')

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 shadow-sm"
    >
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center space-x-2 group">
          <Logo />
        </Link>

        <div className="flex items-center space-x-4">
          {user && !isAuthPage && (
            <>
              <div className="hidden md:flex items-center space-x-2 text-sm">
                <User className="h-4 w-4" />
                <span>{user.name}</span>
              </div>
              <Button variant="ghost" size="sm" onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </>
          )}

          {!user && !isAuthPage && (
            <>
              <Link href="/auth/login">
                <Button variant="ghost" size="sm">Login</Button>
              </Link>
              <Link href="/auth/register">
                <Button size="sm">Sign Up</Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </motion.nav>
  )
}
