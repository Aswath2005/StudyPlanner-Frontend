// Placeholder API functions for React Query
// Replace these with actual API endpoints when backend is ready

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'

// Auth APIs
export const loginUser = async (email: string, password: string) => {
  // TODO: Replace with actual API call
  // const response = await fetch(`${API_BASE_URL}/auth/login`, {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify({ email, password }),
  // })
  // return response.json()
  
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        user: { id: '1', name: 'John Doe', email },
        token: 'dummy-jwt-token',
      })
    }, 1000)
  })
}

export const registerUser = async (name: string, email: string, password: string) => {
  // TODO: Replace with actual API call
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        user: { id: '1', name, email },
        token: 'dummy-jwt-token',
      })
    }, 1000)
  })
}

// Subject APIs
export const fetchSubjects = async (token: string) => {
  // TODO: Replace with actual API call
  // const response = await fetch(`${API_BASE_URL}/subjects`, {
  //   headers: { Authorization: `Bearer ${token}` },
  // })
  // return response.json()
  
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: '1', name: 'Mathematics', difficulty: 'Hard', hoursPerWeek: 10, color: '#3b82f6' },
        { id: '2', name: 'Physics', difficulty: 'Medium', hoursPerWeek: 8, color: '#10b981' },
      ])
    }, 500)
  })
}

export const createSubject = async (token: string, subject: any) => {
  // TODO: Replace with actual API call
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ ...subject, id: Date.now().toString() })
    }, 500)
  })
}

export const updateSubject = async (token: string, id: string, subject: any) => {
  // TODO: Replace with actual API call
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ ...subject, id })
    }, 500)
  })
}

export const deleteSubject = async (token: string, id: string) => {
  // TODO: Replace with actual API call
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true })
    }, 500)
  })
}

// Timetable APIs
export const generateTimetable = async (token: string, preferences: any) => {
  // TODO: Replace with actual API call
  // const response = await fetch(`${API_BASE_URL}/timetable/generate`, {
  //   method: 'POST',
  //   headers: { 
  //     'Content-Type': 'application/json',
  //     Authorization: `Bearer ${token}` 
  //   },
  //   body: JSON.stringify(preferences),
  // })
  // return response.json()
  
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        Monday: [
          { id: '1', day: 'Monday', time: '09:00', subject: 'Mathematics', duration: 2 },
          { id: '2', day: 'Monday', time: '14:00', subject: 'Physics', duration: 1.5 },
        ],
        Tuesday: [
          { id: '3', day: 'Tuesday', time: '10:00', subject: 'Physics', duration: 2 },
        ],
      })
    }, 1500)
  })
}

export const fetchTimetable = async (token: string) => {
  // TODO: Replace with actual API call
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({})
    }, 500)
  })
}

export const saveTimetable = async (token: string, timetable: any) => {
  // TODO: Replace with actual API call
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true })
    }, 500)
  })
}

// Progress APIs
export const fetchProgress = async (token: string) => {
  // TODO: Replace with actual API call
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { subjectId: '1', subjectName: 'Mathematics', completedHours: 6, totalHours: 10, percentage: 60 },
        { subjectId: '2', subjectName: 'Physics', completedHours: 4, totalHours: 8, percentage: 50 },
      ])
    }, 500)
  })
}

export const updateProgressData = async (token: string, subjectId: string, completedHours: number) => {
  // TODO: Replace with actual API call
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true })
    }, 500)
  })
}

// Notes APIs
export const uploadNotes = async (token: string, file: File) => {
  // TODO: Replace with actual API call
  // const formData = new FormData()
  // formData.append('file', file)
  // const response = await fetch(`${API_BASE_URL}/notes/upload`, {
  //   method: 'POST',
  //   headers: { Authorization: `Bearer ${token}` },
  //   body: formData,
  // })
  // return response.json()
  
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ fileId: Date.now().toString(), filename: file.name })
    }, 1000)
  })
}

export const generateSummary = async (token: string, fileId: string) => {
  // TODO: Replace with actual API call
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        summary: 'This is a placeholder AI-generated summary of your notes. The actual summary will be generated by the backend API using AI/ML models.',
      })
    }, 2000)
  })
}
