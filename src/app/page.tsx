'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { BookOpen, Calendar, TrendingUp, Sparkles, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import Navbar from '@/components/Navbar'
import { DoodleArrow, DoodleStar, DoodleUnderline } from '@/components/Doodles'
import dynamic from 'next/dynamic'

// Lazy load the particles component since it's heavy
const FloatingParticles = dynamic(() => import('@/components/FloatingParticles'), {
  ssr: false,
  loading: () => null
})

const features = [
  {
    icon: BookOpen,
    title: 'Manage Subjects',
    description: 'Add and organize your subjects with difficulty levels and time requirements'
  },
  {
    icon: Calendar,
    title: 'Auto-Generate Timetable',
    description: 'AI-powered timetable generation based on your subjects and preferences'
  },
  {
    icon: TrendingUp,
    title: 'Track Progress',
    description: 'Monitor your study progress with interactive charts and analytics'
  },
  {
    icon: Sparkles,
    title: 'AI Notes Summary',
    description: 'Upload your notes and get AI-generated summaries instantly'
  }
]

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col relative">
      <FloatingParticles />
      <Navbar />
      
      {/* Hero Section */}
      <section className="flex-1 container mx-auto px-4 py-20 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute top-40 -left-40 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-20 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl" />
        </div>

        <div className="text-center max-w-3xl mx-auto relative">
          <DoodleStar className="absolute -top-10 -left-10 w-12 h-12 opacity-60" />
          <DoodleStar className="absolute top-0 -right-10 w-8 h-8 opacity-60" />
          
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="inline-block mb-4 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-sm font-medium text-primary"
          >
            ✨ AI-Powered Study Planning
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight relative">
            Study Smarter, <br />
            <span className="relative inline-block">
              Not Harder
              <DoodleUnderline className="absolute -bottom-2 left-0 w-full h-4" />
            </span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            AI-powered study planner that generates personalized timetables, tracks your progress, 
            and summarizes your notes automatically.
          </p>
          
          <div className="flex justify-center space-x-4 relative">
            <DoodleArrow className="absolute -left-24 top-0 w-24 h-24 rotate-12 hidden md:block" />
            <Link href="/auth/register">
              <Button size="lg" className="text-lg group shadow-lg hover:shadow-xl transition-all duration-300 bg-primary hover:bg-primary/90">
                Get Started
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="/auth/login">
              <Button size="lg" variant="outline" className="text-lg border-2 hover:bg-primary/5 transition-all duration-300">
                Sign In
              </Button>
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-6 mt-20 max-w-4xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div key={feature.title} className="transition-transform hover:-translate-y-2">
                <Card className="h-full hover:shadow-2xl transition-all duration-300 border-2 hover:border-primary/50 bg-card/50 backdrop-blur-sm group overflow-hidden relative">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-150 duration-500" />
                  <CardContent className="p-6 relative">
                    <div className="bg-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-inner">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              </div>
            )
          })}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-6 bg-background/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          © 2025 Study Planner. All rights reserved.
        </div>
      </footer>
    </div>
  )
}
