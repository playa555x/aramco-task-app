'use client'

import { useEffect, useState } from 'react'
import { Task, Phase } from '@/types'
import styles from './page.module.css'
import { format } from 'date-fns'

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
        await fetchTasks()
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
        await fetchTasks()
      }
    } catch (error) {
      console.error('Error deleting comment:', error)
    }
  }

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
      <div className="page">
        <div style={{ padding: '40px', textAlign: 'center' }}>Loading tasks...</div>
      </div>
    )
  }

  return (
    <div className="page">
      {/* Confidential Strip */}
      <div className={styles.confidentialStrip}>
        ⚠️ CONFIDENTIAL — FOR INTERNAL USE ONLY
      </div>

      {/* Header */}
      <div className={styles.header}>
        <h1>Aramco Deal — Task List</h1>
        <div className={styles.subtitle}>
          Comprehensive Due Diligence & Verification Checklist
        </div>
      </div>

      {/* Meta Section */}
      <div className={styles.metaSection}>
        <div className={styles.metaGrid}>
          <div className={styles.metaItem}>
            <span className={styles.metaLabel}>Created:</span>
            <span className={styles.metaValue}>Tuesday, 28 January 2025</span>
          </div>
          <div className={styles.metaItem}>
            <span className={styles.metaLabel}>Version:</span>
            <span className={styles.metaValue}>1.0</span>
          </div>
          <div className={styles.metaItem}>
            <span className={styles.metaLabel}>Document Type:</span>
            <span className={styles.metaValue}>Task List</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className={styles.content}>
        {phases.map((phase, index) => (
          phase.tasks.length > 0 && (
            <div key={index}>
              <div className={styles.phaseHeader}>
                {phase.name}
                {phase.date && ` — ${phase.date}`}
              </div>

              {phase.tasks.map((task) => (
                <TaskRow
                  key={task.taskId}
                  task={task}
                  onTaskUpdate={handleTaskUpdate}
                  onCommentAdd={handleCommentAdd}
                  onCommentDelete={handleCommentDelete}
                />
              ))}
            </div>
          )
        ))}
      </div>

      {/* Footer */}
      <div className={styles.footer}>
        <div className={styles.footerNote}>
          <strong>Document Classification: CONFIDENTIAL</strong><br />
          Distribution restricted to authorized personnel only.<br />
          This document contains proprietary and confidential information. Unauthorized disclosure is prohibited.
        </div>
      </div>
    </div>
  )
}

function TaskRow({ task, onTaskUpdate, onCommentAdd, onCommentDelete }: {
  task: Task
  onTaskUpdate: (taskId: string, isCompleted: boolean) => void
  onCommentAdd: (taskId: string, text: string) => void
  onCommentDelete: (commentId: string) => void
}) {
  const [showComments, setShowComments] = useState(task.comments.length > 0)
  const [commentText, setCommentText] = useState('')

  const handleSubmit = () => {
    if (commentText.trim()) {
      onCommentAdd(task.taskId, commentText)
      setCommentText('')
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }

  const getPriorityBadge = (priority?: string) => {
    if (!priority) return null

    const badgeClass = {
      CRITICAL: styles.badgeCritical,
      HIGH: styles.badgeHigh,
      MEDIUM: styles.badgeMedium
    }[priority]

    return (
      <span className={`${styles.badge} ${badgeClass}`}>
        {priority}
      </span>
    )
  }

  return (
    <div className={`${styles.taskRow} ${task.isCompleted ? styles.completed : ''}`}>
      <input
        type="checkbox"
        className={styles.taskCheckbox}
        checked={task.isCompleted}
        onChange={(e) => onTaskUpdate(task.taskId, e.target.checked)}
      />

      <div className={styles.taskContent}>
        <div className={styles.taskTitle}>
          {task.title}
          {getPriorityBadge(task.priority)}
        </div>

        <div className={styles.taskResponsible}>
          <strong>Responsible:</strong> {task.responsible}
        </div>

        <div className={styles.taskDeadline}>
          <strong>Deadline:</strong> {task.deadline}
        </div>

        <button
          className={styles.commentToggle}
          onClick={() => setShowComments(!showComments)}
        >
          {showComments ? '− Hide Comments' : '+ Add Comment / Note'}
          {task.comments.length > 0 && ` (${task.comments.length})`}
        </button>

        {showComments && (
          <div className={styles.commentSection}>
            {task.comments.length > 0 && (
              <div className={styles.commentList}>
                {task.comments.map((comment) => (
                  <div key={comment.commentId} className={styles.commentItem}>
                    <div className={styles.commentHeader}>
                      <span className={styles.commentTimestamp}>
                        {format(new Date(comment.timestamp), 'dd.MM.yyyy HH:mm')}
                      </span>
                      <button
                        className={styles.commentDelete}
                        onClick={() => onCommentDelete(comment.commentId)}
                      >
                        Delete
                      </button>
                    </div>
                    <div className={styles.commentText}>{comment.text}</div>
                  </div>
                ))}
              </div>
            )}

            <div className={styles.commentInputWrapper}>
              <textarea
                className={styles.commentTextarea}
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Add a comment or note... (Shift+Enter for new line, Enter to submit)"
              />
              <button
                className={styles.commentAddBtn}
                onClick={handleSubmit}
                disabled={!commentText.trim()}
              >
                Add
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
