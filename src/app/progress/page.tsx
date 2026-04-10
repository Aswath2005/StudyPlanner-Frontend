'use client'

import { useState } from 'react'
import { useAppStore } from '@/store/useAppStore'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import ProgressChart from '@/components/ProgressChart'
import { TrendingUp, Save } from 'lucide-react'
import { motion } from 'framer-motion'

export default function ProgressPage() {
  const { progress, subjects, updateProgress } = useAppStore()
  const [editedHours, setEditedHours] = useState<{ [key: string]: number }>({})

  const handleUpdateProgress = (subjectId: string) => {
    const hours = editedHours[subjectId]
    if (hours !== undefined) {
      updateProgress(subjectId, hours)
      alert('Progress updated successfully!')
    }
  }

  const overallProgress = progress.length > 0
    ? Math.round(progress.reduce((acc, p) => acc + p.percentage, 0) / progress.length)
    : 0

  const totalHours = progress.reduce((acc, p) => acc + p.totalHours, 0)
  const completedHours = progress.reduce((acc, p) => acc + p.completedHours, 0)

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold">Progress Tracking</h1>
        <p className="text-muted-foreground mt-2">
          Monitor your study progress and achievements
        </p>
      </motion.div>

      {/* Overall Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Overall Progress</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{overallProgress}%</div>
              <p className="text-xs text-muted-foreground">
                Across all subjects
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Hours</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{completedHours} / {totalHours}</div>
              <p className="text-xs text-muted-foreground">
                Hours completed
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Subjects</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{subjects.length}</div>
              <p className="text-xs text-muted-foreground">
                Subjects tracked
              </p>
            </CardContent>
          </Card>
        </div>
      </motion.div>

      {/* Progress Visualization */}
      {progress.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Tabs defaultValue="bar" className="space-y-4">
            <TabsList>
              <TabsTrigger value="bar">Bar Chart</TabsTrigger>
              <TabsTrigger value="pie">Pie Chart</TabsTrigger>
            </TabsList>

            <TabsContent value="bar">
              <ProgressChart data={progress} type="bar" />
            </TabsContent>

            <TabsContent value="pie">
              <ProgressChart data={progress} type="pie" />
            </TabsContent>
          </Tabs>
        </motion.div>
      )}

      {/* Update Progress */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Update Progress</CardTitle>
            <CardDescription>
              Log your completed study hours for each subject
            </CardDescription>
          </CardHeader>
          <CardContent>
            {progress.length > 0 ? (
              <div className="space-y-4">
                {progress.map((item, index) => (
                  <motion.div
                    key={item.subjectId}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-end space-x-4 p-4 border rounded-lg"
                  >
                    <div className="flex-1">
                      <Label htmlFor={`hours-${item.subjectId}`}>
                        {item.subjectName}
                      </Label>
                      <div className="text-sm text-muted-foreground mb-2">
                        Current: {item.completedHours} / {item.totalHours} hours ({item.percentage.toFixed(0)}%)
                      </div>
                      <Input
                        id={`hours-${item.subjectId}`}
                        type="number"
                        min="0"
                        max={item.totalHours}
                        step="0.5"
                        placeholder="Completed hours"
                        defaultValue={item.completedHours}
                        onChange={(e) => setEditedHours({
                          ...editedHours,
                          [item.subjectId]: parseFloat(e.target.value),
                        })}
                      />
                    </div>
                    <Button
                      onClick={() => handleUpdateProgress(item.subjectId)}
                      disabled={editedHours[item.subjectId] === undefined}
                    >
                      <Save className="h-4 w-4 mr-2" />
                      Update
                    </Button>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                No progress data available. Add subjects and generate a timetable to start tracking.
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
