'use client'

import { useEffect, useState } from 'react'
import { Task, Phase } from '@/types'
import TaskRow from '@/components/TaskRow'
import PhaseSection from '@/components/PhaseSection'
import Header from '@/components/Header'

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchTasks()
  }, [])

  const fetchTasks = async () => {
    try {
      const response = await fetch('/api/tasks')
      const data = await response.json()
      setTasks(data)
    } catch (error) {
      console.error('Error fetching tasks:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleTaskUpdate = async (taskId: string, isCompleted: boolean) => {
    try {
      const response = await fetch(`/api/tasks/${taskId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isCompleted })
      })

      if (response.ok) {
        const updatedTask = await response.json()
        setTasks(tasks.map(task =>
          task.taskId === taskId ? updatedTask : task
        ))
      }
    } catch (error) {
      console.error('Error updating task:', error)
    }
  }

  const handleCommentAdd = async (taskId: string, text: string) => {
    try {
      const response = await fetch('/api/comments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          taskId,
          text,
          commentId: `comment-${Date.now()}`,
          timestamp: new Date().toISOString()
        })
      })

      if (response.ok) {
        await fetchTasks() // Refresh tasks to get updated comments
      }
    } catch (error) {
      console.error('Error adding comment:', error)
    }
  }

  const handleCommentDelete = async (commentId: string) => {
    try {
      const response = await fetch(`/api/comments/${commentId}`, {
        method: 'DELETE'
      })

      if (response.ok) {
        await fetchTasks() // Refresh tasks
      }
    } catch (error) {
      console.error('Error deleting comment:', error)
    }
  }

  // Group tasks by phase
  const phases: Phase[] = [
    {
      name: 'Phase 1: Initial Due Diligence & Document Gathering',
      date: 'Tuesday, 28 January',
      tasks: tasks.filter(t => t.phase === 'phase1')
    },
    {
      name: 'Phase 2: Preliminary Verification & Risk Assessment',
      date: 'Wednesday, 29 January',
      tasks: tasks.filter(t => t.phase === 'phase2')
    },
    {
      name: 'Phase 3: Financial & Legal Deep-Dive',
      date: 'Thursday, 30 January',
      tasks: tasks.filter(t => t.phase === 'phase3')
    },
    {
      name: 'Phase 4: Technical & Operational Verification',
      date: 'Friday, 31 January',
      tasks: tasks.filter(t => t.phase === 'phase4')
    },
    {
      name: 'Phase 5: Final Compliance & Documentation Preparation',
      date: 'Saturday–Sunday, 1–2 February',
      tasks: tasks.filter(t => t.phase === 'phase5')
    },
    {
      name: 'Phase 6: Submission & Post-Submission Follow-Up',
      tasks: tasks.filter(t => t.phase === 'phase6')
    }
  ]

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading tasks...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-[1400px] mx-auto p-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          {/* Document Info */}
          <div className="border-b border-gray-200 p-6">
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div>
                <div className="font-semibold text-gray-700">Created</div>
                <div className="text-gray-600">Tuesday, 28 January 2025</div>
              </div>
              <div>
                <div className="font-semibold text-gray-700">Version</div>
                <div className="text-gray-600">1.0</div>
              </div>
              <div>
                <div className="font-semibold text-gray-700">Document Type</div>
                <div className="text-gray-600">Task List</div>
              </div>
            </div>
          </div>

          {/* Phases and Tasks */}
          {phases.map((phase, index) => (
            <PhaseSection
              key={index}
              phase={phase}
              onTaskUpdate={handleTaskUpdate}
              onCommentAdd={handleCommentAdd}
              onCommentDelete={handleCommentDelete}
            />
          ))}
        </div>

        {/* Footer */}
        <div className="mt-6 text-center text-sm text-gray-500 space-y-2">
          <p className="font-semibold">Document Classification: CONFIDENTIAL</p>
          <p>Distribution restricted to authorized personnel only.</p>
          <p className="text-xs">
            This document contains proprietary and confidential information.
            Unauthorized disclosure is prohibited.
          </p>
        </div>
      </main>
    </div>
  )
}
