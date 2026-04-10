'use client'

import { useState } from 'react'
import { 
  DndContext, 
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  useDraggable,
  useDroppable,
} from '@dnd-kit/core'
import { TimeSlot, Timetable } from '@/store/useAppStore'
import { Card } from '@/components/ui/card'
import { motion } from 'framer-motion'
import { Clock, GripVertical, X } from 'lucide-react'
import { cn } from '@/lib/utils'

interface TimetableGridProps {
  timetable: Timetable
  onUpdateSlot?: (day: string, slot: TimeSlot) => void
  onDeleteSlot?: (day: string, time: string) => void
  editable?: boolean
}

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
const TIME_SLOTS = [
  '06:00', '07:00', '08:00', '09:00', '10:00', '11:00',
  '12:00', '13:00', '14:00', '15:00', '16:00', '17:00',
  '18:00', '19:00', '20:00', '21:00', '22:00'
]

export default function TimetableGrid({ timetable, onUpdateSlot, onDeleteSlot, editable = false }: TimetableGridProps) {
  const [activeSlot, setActiveSlot] = useState<TimeSlot | null>(null)
  
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  )

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event
    const slot = active.data.current as TimeSlot
    setActiveSlot(slot)
  }

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event
    
    if (over && onUpdateSlot) {
      const slot = active.data.current as TimeSlot
      const [newDay, newTime] = (over.id as string).split('-')
      
      const updatedSlot = {
        ...slot,
        day: newDay,
        time: newTime,
      }
      
      onUpdateSlot(newDay, updatedSlot)
    }
    
    setActiveSlot(null)
  }

  const getSlotAtTime = (day: string, time: string) => {
    const daySlots = timetable[day] || []
    return daySlots.find(slot => slot.time === time)
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="overflow-x-auto">
        <div className="min-w-[800px] grid grid-cols-8 gap-2">
          {/* Header - Time Column */}
          <div className="font-semibold text-sm text-muted-foreground p-2">
            Time
          </div>
          
          {/* Header - Days */}
          {DAYS.map((day) => (
            <div key={day} className="font-semibold text-sm text-center p-2">
              {day}
            </div>
          ))}

          {/* Time Slots */}
          {TIME_SLOTS.map((time) => (
            <>
              {/* Time Label */}
              <div key={`time-${time}`} className="text-xs text-muted-foreground p-2 flex items-center">
                <Clock className="h-3 w-3 mr-1" />
                {time}
              </div>
              
              {/* Day Cells */}
              {DAYS.map((day) => {
                const slot = getSlotAtTime(day, time)
                const cellId = `${day}-${time}`
                
                return (
                  <DroppableCell key={cellId} id={cellId} editable={editable}>
                    {slot && (
                      <DraggableSlot 
                        slot={slot} 
                        editable={editable}
                        slotId={`${slot.subject}-${day}-${time}`}
                        onDelete={() => onDeleteSlot?.(day, time)}
                      />
                    )}
                  </DroppableCell>
                )
              })}
            </>
          ))}
        </div>
      </div>

      <DragOverlay>
        {activeSlot && (
          <div className="w-32 opacity-90 shadow-lg">
            <SlotCard slot={activeSlot} editable={false} isDragging />
          </div>
        )}
      </DragOverlay>
    </DndContext>
  )
}

interface DroppableCellProps {
  id: string
  editable: boolean
  children: React.ReactNode
}

function DroppableCell({ id, editable, children }: DroppableCellProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: id,
    disabled: !editable,
  })

  return (
    <div
      ref={setNodeRef}
      className={cn(
        "min-h-[60px] p-1 border rounded-md transition-all duration-200",
        editable && "hover:bg-accent/50",
        isOver && editable && "bg-primary/20 border-primary border-2 scale-105"
      )}
    >
      {children}
    </div>
  )
}

interface DraggableSlotProps {
  slot: TimeSlot
  editable: boolean
  slotId: string
  onDelete?: () => void
}

function DraggableSlot({ slot, editable, slotId, onDelete }: DraggableSlotProps) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: slotId,
    data: slot,
    disabled: !editable,
  })

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      className={cn(
        isDragging && "opacity-30"
      )}
    >
      <SlotCard slot={slot} editable={editable} isDragging={isDragging} onDelete={onDelete} />
    </div>
  )
}

interface SlotCardProps {
  slot: TimeSlot
  editable: boolean
  isDragging?: boolean
  onDelete?: () => void
}

function SlotCard({ slot, editable, isDragging = false, onDelete }: SlotCardProps) {
  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (onDelete && confirm(`Delete ${slot.subject} session?`)) {
      onDelete()
    }
  }

  return (
    <Card
      className={cn(
        "p-2 rounded bg-gradient-to-br from-primary/10 to-primary/5 border-l-4 border-primary text-xs shadow-sm hover:shadow-md transition-all relative group",
        editable && "cursor-grab active:cursor-grabbing hover:scale-105",
        isDragging && "shadow-xl scale-110"
      )}
    >
      {editable && onDelete && (
        <button
          onClick={handleDelete}
          className="absolute -top-1 -right-1 w-5 h-5 bg-destructive text-destructive-foreground rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:scale-110 shadow-md z-10"
          aria-label="Delete session"
        >
          <X className="h-3 w-3" />
        </button>
      )}
      <div className="flex items-start gap-1">
        {editable && <GripVertical className="h-3 w-3 text-muted-foreground flex-shrink-0 mt-0.5" />}
        <div className="flex-1 min-w-0">
          <div className="font-semibold truncate">{slot.subject}</div>
          <div className="text-muted-foreground flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {slot.duration}h
          </div>
        </div>
      </div>
    </Card>
  )
}
