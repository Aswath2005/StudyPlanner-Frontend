'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ProgressData } from '@/store/useAppStore'
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts'

interface ProgressChartProps {
  data: ProgressData[]
  type?: 'bar' | 'pie'
}

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899']

export default function ProgressChart({ data, type = 'bar' }: ProgressChartProps) {
  if (!data || data.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Progress Overview</CardTitle>
        </CardHeader>
        <CardContent className="flex items-center justify-center h-64 text-muted-foreground">
          No progress data available
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border-2 hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-card to-muted/5">
      <CardHeader>
        <CardTitle className="flex items-center">
          <div className="w-1 h-6 bg-gradient-to-b from-primary to-purple-600 rounded-full mr-3" />
          Progress Overview
        </CardTitle>
      </CardHeader>
      <CardContent>
        {type === 'bar' ? (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="subjectName" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="completedHours" fill="#3b82f6" name="Completed Hours" />
              <Bar dataKey="totalHours" fill="#e5e7eb" name="Total Hours" />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={data}
                dataKey="percentage"
                nameKey="subjectName"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label={(entry) => `${entry.subjectName}: ${entry.percentage.toFixed(0)}%`}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  )
}
