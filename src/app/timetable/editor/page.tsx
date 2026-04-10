'use client'

import { useAppStore } from '@/store/useAppStore'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import TimetableGrid from '@/components/TimetableGrid'
import { Save, Calendar, ArrowLeft } from 'lucide-react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { saveTimetable } from '@/lib/api'
import { useState } from 'react'

export default function TimetableEditorPage() {
  const { timetable, updateTimeSlot, deleteTimeSlot, token } = useAppStore()
  const [saving, setSaving] = useState(false)

  const handleSave = async () => {
    setSaving(true)
    try {
      await saveTimetable(token || '', timetable)
      alert('Timetable saved successfully!')
    } catch (error) {
      console.error('Failed to save timetable:', error)
      alert('Failed to save timetable. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  const totalSlots = Object.values(timetable).flat().length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-bold">Timetable Editor</h1>
          <p className="text-muted-foreground mt-2">
            Drag and drop to customize your study schedule
          </p>
        </motion.div>

        <div className="flex space-x-2">
          <Link href="/timetable/generate">
            <Button variant="outline">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Generate
            </Button>
          </Link>
          <Button onClick={handleSave} disabled={saving || totalSlots === 0}>
            {saving ? (
              <>Saving...</>
            ) : (
              <>
                <Save className="mr-2 h-4 w-4" />
                Save Timetable
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Calendar className="mr-2 h-5 w-5" />
              Timetable Overview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-around">
              <div className="text-center">
                <p className="text-3xl font-bold text-primary">{totalSlots}</p>
                <p className="text-sm text-muted-foreground">Total Sessions</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-primary">
                  {Object.keys(timetable).length}
                </p>
                <p className="text-sm text-muted-foreground">Active Days</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-primary">
                  {Math.round(
                    Object.values(timetable)
                      .flat()
                      .reduce((acc, slot) => acc + slot.duration, 0)
                  )}
                </p>
                <p className="text-sm text-muted-foreground">Total Hours</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Timetable Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Weekly Schedule</CardTitle>
            <CardDescription>
              Drag study sessions to different time slots to customize your timetable
            </CardDescription>
          </CardHeader>
          <CardContent>
            {totalSlots > 0 ? (
              <TimetableGrid
                timetable={timetable}
                onUpdateSlot={updateTimeSlot}
                onDeleteSlot={deleteTimeSlot}
                editable={true}
              />
            ) : (
              <div className="text-center py-12">
                <Calendar className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground mb-4">
                  No timetable generated yet
                </p>
                <Link href="/timetable/generate">
                  <Button>
                    Generate Timetable
                  </Button>
                </Link>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>

      {/* Instructions */}
      {totalSlots > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>How to Use</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <p>• <strong>Drag and Drop:</strong> Click and hold on a study session to move it to a different time slot</p>
              <p>• <strong>Time Slots:</strong> Each cell represents a specific day and time</p>
              <p>• <strong>Save Changes:</strong> Click the &quot;Save Timetable&quot; button to save your customizations</p>
              <p>• <strong>Regenerate:</strong> Go back to generate a new timetable if needed</p>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  )
}
