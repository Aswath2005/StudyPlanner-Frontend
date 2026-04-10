'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAppStore } from '@/store/useAppStore'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { generateTimetable } from '@/lib/api'
import { Loader2, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'

export default function GenerateTimetablePage() {
  const router = useRouter()
  const { subjects, setTimetable, token } = useAppStore()
  const [loading, setLoading] = useState(false)
  const [preferences, setPreferences] = useState({
    startTime: '08:00',
    endTime: '20:00',
    breakDuration: 30,
    sessionDuration: 90,
    daysPerWeek: 5,
    priorityLevel: 'balanced',
  })

  const handleGenerate = async () => {
    if (subjects.length === 0) {
      alert('Please add at least one subject before generating a timetable')
      return
    }

    setLoading(true)

    try {
      const timetableData: any = await generateTimetable(token || '', {
        subjects: subjects.map(s => ({
          id: s.id,
          name: s.name,
          hoursPerWeek: s.hoursPerWeek,
          difficulty: s.difficulty,
        })),
        ...preferences,
      })

      setTimetable(timetableData)
      router.push('/timetable/editor')
    } catch (error) {
      console.error('Failed to generate timetable:', error)
      alert('Failed to generate timetable. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6 max-w-3xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold">Generate Timetable</h1>
        <p className="text-muted-foreground mt-2">
          Configure your preferences and let AI create the perfect study schedule
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card className="border-2 hover:shadow-xl transition-all duration-300">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Sparkles className="mr-2 h-5 w-5 text-primary" />
              Timetable Preferences
            </CardTitle>
            <CardDescription>
              Customize your study schedule based on your preferences
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="startTime">Start Time</Label>
                <Input
                  id="startTime"
                  type="time"
                  value={preferences.startTime}
                  onChange={(e) => setPreferences({ ...preferences, startTime: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="endTime">End Time</Label>
                <Input
                  id="endTime"
                  type="time"
                  value={preferences.endTime}
                  onChange={(e) => setPreferences({ ...preferences, endTime: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="breakDuration">Break Duration (minutes)</Label>
                <Input
                  id="breakDuration"
                  type="number"
                  min="15"
                  max="60"
                  value={preferences.breakDuration}
                  onChange={(e) => setPreferences({ ...preferences, breakDuration: parseInt(e.target.value) })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="sessionDuration">Session Duration (minutes)</Label>
                <Input
                  id="sessionDuration"
                  type="number"
                  min="30"
                  max="180"
                  value={preferences.sessionDuration}
                  onChange={(e) => setPreferences({ ...preferences, sessionDuration: parseInt(e.target.value) })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="daysPerWeek">Study Days per Week</Label>
                <Select
                  value={preferences.daysPerWeek.toString()}
                  onValueChange={(value) => setPreferences({ ...preferences, daysPerWeek: parseInt(value) })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="5">5 days (Mon-Fri)</SelectItem>
                    <SelectItem value="6">6 days (Mon-Sat)</SelectItem>
                    <SelectItem value="7">7 days (All week)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="priorityLevel">Priority Level</Label>
                <Select
                  value={preferences.priorityLevel}
                  onValueChange={(value) => setPreferences({ ...preferences, priorityLevel: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="easy-first">Easy First</SelectItem>
                    <SelectItem value="balanced">Balanced</SelectItem>
                    <SelectItem value="hard-first">Hard First</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="pt-4">
              <Button
                onClick={handleGenerate}
                disabled={loading || subjects.length === 0}
                className="w-full group bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90 shadow-lg hover:shadow-xl transition-all duration-300"
                size="lg"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating Timetable...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4 group-hover:rotate-12 transition-transform" />
                    Generate AI Timetable
                  </>
                )}
              </Button>
            </div>

            {subjects.length === 0 && (
              <p className="text-sm text-destructive text-center">
                Please add at least one subject before generating a timetable
              </p>
            )}
          </CardContent>
        </Card>
      </motion.div>

      {/* Current Subjects */}
      {subjects.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Your Subjects</CardTitle>
              <CardDescription>
                These subjects will be included in your timetable
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {subjects.map((subject) => (
                  <div
                    key={subject.id}
                    className="flex items-center justify-between p-3 border rounded-lg"
                  >
                    <div className="flex items-center space-x-3">
                      <div
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: subject.color }}
                      />
                      <div>
                        <p className="font-medium">{subject.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {subject.hoursPerWeek} hours/week • {subject.difficulty}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  )
}
