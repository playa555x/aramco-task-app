'use client'

import { useState } from 'react'
import { Task } from '@/types'
import CommentSection from './CommentSection'

interface TaskRowProps {
  task: Task
  onTaskUpdate: (taskId: string, isCompleted: boolean) => void
  onCommentAdd: (taskId: string, text: string) => void
  onCommentDelete: (commentId: string) => void
}

export default function TaskRow({
  task,
  onTaskUpdate,
  onCommentAdd,
  onCommentDelete
}: TaskRowProps) {
  const [showComments, setShowComments] = useState(task.comments.length > 0)

  const getPriorityBadge = (priority?: string) => {
    if (!priority) return null

    const styles = {
      CRITICAL: 'bg-red-600 text-white',
      HIGH: 'bg-orange-500 text-white',
      MEDIUM: 'bg-blue-500 text-white'
    }

    return (
      <span className={`px-2 py-1 rounded text-xs font-bold ${styles[priority as keyof typeof styles]}`}>
        {priority}
      </span>
    )
  }

  return (
    <div className="border-b border-gray-100 last:border-b-0 hover:bg-gray-50 transition-colors">
      <div className="p-4">
        <div className="flex items-start gap-4">
          {/* Checkbox */}
          <div className="flex items-center pt-1">
            <input
              type="checkbox"
              checked={task.isCompleted}
              onChange={(e) => onTaskUpdate(task.taskId, e.target.checked)}
              className="w-5 h-5 rounded border-gray-300 text-green-600 focus:ring-green-500 cursor-pointer"
            />
          </div>

          {/* Task Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3
                    className={`font-semibold text-gray-900 ${
                      task.isCompleted ? 'line-through text-gray-500' : ''
                    }`}
                  >
                    {task.title}
                  </h3>
                  {getPriorityBadge(task.priority)}
                </div>

                <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                  <div>
                    <span className="font-medium">Responsible:</span> {task.responsible}
                  </div>
                  <div>
                    <span className="font-medium">Deadline:</span> {task.deadline}
                  </div>
                </div>

                {/* Comments Toggle */}
                <button
                  onClick={() => setShowComments(!showComments)}
                  className="mt-2 text-sm text-blue-600 hover:text-blue-800 font-medium"
                >
                  {showComments ? '− Hide Comments' : '+ Add Comment / Note'}
                  {task.comments.length > 0 && ` (${task.comments.length})`}
                </button>
              </div>
            </div>

            {/* Comment Section */}
            {showComments && (
              <CommentSection
                task={task}
                onCommentAdd={onCommentAdd}
                onCommentDelete={onCommentDelete}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
