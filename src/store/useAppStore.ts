import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface User {
  id: string
  name: string
  email: string
}

export interface Subject {
  id: string
  name: string
  difficulty: 'Easy' | 'Medium' | 'Hard'
  hoursPerWeek: number
  color?: string
}

export interface TimeSlot {
  id: string
  day: string
  time: string
  subject: string
  duration: number
}

export interface Timetable {
  [key: string]: TimeSlot[]
}

export interface ProgressData {
  subjectId: string
  subjectName: string
  completedHours: number
  totalHours: number
  percentage: number
}

interface AppState {
  // User & Auth
  user: User | null
  token: string | null
  setUser: (user: User | null) => void
  setToken: (token: string | null) => void
  logout: () => void

  // Subjects
  subjects: Subject[]
  setSubjects: (subjects: Subject[]) => void
  addSubject: (subject: Subject) => void
  updateSubject: (id: string, subject: Partial<Subject>) => void
  deleteSubject: (id: string) => void

  // Timetable
  timetable: Timetable
  setTimetable: (timetable: Timetable) => void
  updateTimeSlot: (day: string, slot: TimeSlot) => void
  removeTimeSlot: (day: string, slotId: string) => void
  deleteTimeSlot: (day: string, time: string) => void

  // Progress
  progress: ProgressData[]
  setProgress: (progress: ProgressData[]) => void
  updateProgress: (subjectId: string, completedHours: number) => void

  // Notes Summary
  notesSummary: string
  setNotesSummary: (summary: string) => void
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      // Initial state
      user: null,
      token: null,
      subjects: [],
      timetable: {},
      progress: [],
      notesSummary: '',

      // User & Auth actions
      setUser: (user) => set({ user }),
      setToken: (token) => set({ token }),
      logout: () => set({ user: null, token: null, subjects: [], timetable: {}, progress: [], notesSummary: '' }),

      // Subjects actions
      setSubjects: (subjects) => set({ subjects }),
      addSubject: (subject) => set((state) => ({ 
        subjects: [...state.subjects, subject] 
      })),
      updateSubject: (id, updatedSubject) => set((state) => ({
        subjects: state.subjects.map((s) => 
          s.id === id ? { ...s, ...updatedSubject } : s
        ),
      })),
      deleteSubject: (id) => set((state) => ({
        subjects: state.subjects.filter((s) => s.id !== id),
      })),

      // Timetable actions
      setTimetable: (timetable) => set({ timetable }),
      updateTimeSlot: (day, slot) => set((state) => {
        const daySlots = state.timetable[day] || []
        const existingIndex = daySlots.findIndex((s) => s.id === slot.id)
        
        if (existingIndex >= 0) {
          daySlots[existingIndex] = slot
        } else {
          daySlots.push(slot)
        }
        
        return {
          timetable: {
            ...state.timetable,
            [day]: daySlots,
          },
        }
      }),
      removeTimeSlot: (day, slotId) => set((state) => ({
        timetable: {
          ...state.timetable,
          [day]: (state.timetable[day] || []).filter((s) => s.id !== slotId),
        },
      })),
      deleteTimeSlot: (day, time) => set((state) => ({
        timetable: {
          ...state.timetable,
          [day]: (state.timetable[day] || []).filter((s) => s.time !== time),
        },
      })),

      // Progress actions
      setProgress: (progress) => set({ progress }),
      updateProgress: (subjectId, completedHours) => set((state) => ({
        progress: state.progress.map((p) =>
          p.subjectId === subjectId
            ? { 
                ...p, 
                completedHours, 
                percentage: (completedHours / p.totalHours) * 100 
              }
            : p
        ),
      })),

      // Notes Summary actions
      setNotesSummary: (summary) => set({ notesSummary: summary }),
    }),
    {
      name: 'study-planner-storage',
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        subjects: state.subjects,
        timetable: state.timetable,
        progress: state.progress,
      }),
    }
  )
)
