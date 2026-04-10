'use client'

import { useAppStore } from '@/store/useAppStore'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Calendar, BookOpen, TrendingUp, FileText, Plus, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import ProgressChart from '@/components/ProgressChart'

export default function DashboardPage() {
  const { user, subjects, timetable, progress } = useAppStore()

  const stats = [
    {
      title: 'Total Subjects',
      value: subjects.length,
      icon: BookOpen,
      color: 'text-blue-600',
      href: '/subjects'
    },
    {
      title: 'Study Hours/Week',
      value: subjects.reduce((acc, s) => acc + s.hoursPerWeek, 0),
      icon: Calendar,
      color: 'text-green-600',
      href: '/timetable/generate'
    },
    {
      title: 'Overall Progress',
      value: progress.length > 0 
        ? `${Math.round(progress.reduce((acc, p) => acc + p.percentage, 0) / progress.length)}%`
        : '0%',
      icon: TrendingUp,
      color: 'text-purple-600',
      href: '/progress'
    },
    {
      title: 'Timetable Slots',
      value: Object.values(timetable).flat().length,
      icon: FileText,
      color: 'text-orange-600',
      href: '/timetable/editor'
    }
  ]

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold">Welcome back, {user?.name}! 👋</h1>
        <p className="text-muted-foreground mt-2">
          Here&apos;s an overview of your study plan
        </p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
            >
              <Link href={stat.href}>
                <Card className="hover:shadow-2xl transition-all duration-300 cursor-pointer border-2 hover:border-primary/30 bg-gradient-to-br from-card to-muted/10 group relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative z-10">
                    <CardTitle className="text-sm font-medium group-hover:text-primary transition-colors">
                      {stat.title}
                    </CardTitle>
                    <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <Icon className={`h-4 w-4 ${stat.color}`} />
                    </div>
                  </CardHeader>
                  <CardContent className="relative z-10">
                    <div className="text-3xl font-bold bg-gradient-to-br from-foreground to-foreground/70 bg-clip-text">{stat.value}</div>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          )
        })}
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Get started with common tasks</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2">
            <Link href="/subjects">
              <Button variant="outline" className="w-full justify-start h-auto py-4 group hover:border-primary/50 hover:bg-primary/5 transition-all duration-300">
                <div className="p-2 rounded-lg bg-blue-500/10 group-hover:bg-blue-500/20 transition-colors mr-3">
                  <Plus className="h-5 w-5 text-blue-600" />
                </div>
                <div className="text-left">
                  <div className="font-semibold group-hover:text-primary transition-colors">Add New Subject</div>
                  <div className="text-xs text-muted-foreground">Create a new subject to study</div>
                </div>
              </Button>
            </Link>

            <Link href="/timetable/generate">
              <Button variant="outline" className="w-full justify-start h-auto py-4 group hover:border-primary/50 hover:bg-primary/5 transition-all duration-300">
                <div className="p-2 rounded-lg bg-green-500/10 group-hover:bg-green-500/20 transition-colors mr-3">
                  <Calendar className="h-5 w-5 text-green-600" />
                </div>
                <div className="text-left">
                  <div className="font-semibold group-hover:text-primary transition-colors">Generate Timetable</div>
                  <div className="text-xs text-muted-foreground">Create AI-powered study schedule</div>
                </div>
              </Button>
            </Link>

            <Link href="/progress">
              <Button variant="outline" className="w-full justify-start h-auto py-4 group hover:border-primary/50 hover:bg-primary/5 transition-all duration-300">
                <div className="p-2 rounded-lg bg-purple-500/10 group-hover:bg-purple-500/20 transition-colors mr-3">
                  <TrendingUp className="h-5 w-5 text-purple-600" />
                </div>
                <div className="text-left">
                  <div className="font-semibold group-hover:text-primary transition-colors">View Progress</div>
                  <div className="text-xs text-muted-foreground">Track your study progress</div>
                </div>
              </Button>
            </Link>

            <Link href="/notes/upload">
              <Button variant="outline" className="w-full justify-start h-auto py-4 group hover:border-primary/50 hover:bg-primary/5 transition-all duration-300">
                <div className="p-2 rounded-lg bg-orange-500/10 group-hover:bg-orange-500/20 transition-colors mr-3">
                  <FileText className="h-5 w-5 text-orange-600" />
                </div>
                <div className="text-left">
                  <div className="font-semibold group-hover:text-primary transition-colors">Upload Notes</div>
                  <div className="text-xs text-muted-foreground">Get AI-generated summaries</div>
                </div>
              </Button>
            </Link>
          </CardContent>
        </Card>
      </motion.div>

      {/* Progress Chart */}
      {progress.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <ProgressChart data={progress} type="bar" />
        </motion.div>
      )}

      {/* Empty State */}
      {subjects.length === 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card className="border-2 border-dashed hover:border-primary/50 transition-all duration-300 bg-gradient-to-br from-background to-muted/10">
            <CardContent className="flex flex-col items-center justify-center py-12">
              <motion.div
                animate={{ 
                  y: [0, -10, 0],
                }}
                transition={{ 
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <BookOpen className="h-16 w-16 text-primary mb-4" />
              </motion.div>
              <h3 className="text-xl font-semibold mb-2">No subjects yet</h3>
              <p className="text-muted-foreground mb-4 text-center">
                Get started by adding your first subject
              </p>
              <Link href="/subjects">
                <Button className="shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90">
                  Add Subject
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  )
}
