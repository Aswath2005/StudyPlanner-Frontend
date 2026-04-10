'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Subject } from '@/store/useAppStore'
import { Pencil, Trash2, Clock } from 'lucide-react'
import { motion } from 'framer-motion'

interface SubjectCardProps {
  subject: Subject
  onEdit?: (subject: Subject) => void
  onDelete?: (id: string) => void
}

const difficultyColors = {
  Easy: 'bg-green-500',
  Medium: 'bg-yellow-500',
  Hard: 'bg-red-500',
}

export default function SubjectCard({ subject, onEdit, onDelete }: SubjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ scale: 1.03, y: -4 }}
      transition={{ duration: 0.2 }}
    >
      <Card className="relative overflow-hidden border-2 hover:border-primary/30 hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-card to-muted/5 group">
        <div 
          className="absolute top-0 left-0 w-1.5 h-full group-hover:w-2 transition-all duration-300"
          style={{ backgroundColor: subject.color || '#3b82f6' }}
        />
        <div 
          className="absolute top-0 right-0 w-24 h-24 rounded-full blur-3xl opacity-20 group-hover:opacity-30 transition-opacity duration-300"
          style={{ backgroundColor: subject.color || '#3b82f6' }}
        />
        
        <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2 pl-6">
          <div className="space-y-1">
            <CardTitle className="text-xl">{subject.name}</CardTitle>
            <Badge 
              variant="secondary"
              className={`${difficultyColors[subject.difficulty]} text-white`}
            >
              {subject.difficulty}
            </Badge>
          </div>
          
          <div className="flex space-x-2">
            {onEdit && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onEdit(subject)}
              >
                <Pencil className="h-4 w-4" />
              </Button>
            )}
            {onDelete && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onDelete(subject.id)}
              >
                <Trash2 className="h-4 w-4 text-destructive" />
              </Button>
            )}
          </div>
        </CardHeader>
        
        <CardContent className="pl-6">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>{subject.hoursPerWeek} hours/week</span>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
