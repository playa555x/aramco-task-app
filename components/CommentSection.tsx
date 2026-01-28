'use client'

import { useState } from 'react'
import { Task } from '@/types'
import { format } from 'date-fns'

interface CommentSectionProps {
  task: Task
  onCommentAdd: (taskId: string, text: string) => void
  onCommentDelete: (commentId: string) => void
}

export default function CommentSection({
  task,
  onCommentAdd,
  onCommentDelete
}: CommentSectionProps) {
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

  return (
    <div className="mt-4 space-y-3">
      {/* Existing Comments */}
      {task.comments.length > 0 && (
        <div className="space-y-2">
          {task.comments.map((comment) => (
            <div
              key={comment.commentId}
              className="bg-blue-50 border border-blue-200 rounded p-3 relative group"
            >
              <div className="flex justify-between items-start gap-2">
                <div className="flex-1">
                  <p className="text-sm text-gray-800 whitespace-pre-wrap">
                    {comment.text}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    {format(new Date(comment.timestamp), 'dd.MM.yyyy HH:mm')}
                  </p>
                </div>
                <button
                  onClick={() => onCommentDelete(comment.commentId)}
                  className="text-red-500 hover:text-red-700 opacity-0 group-hover:opacity-100 transition-opacity"
                  title="Delete comment"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Comment Form */}
      <div className="flex gap-2">
        <textarea
          value={commentText}
          onChange={(e) => setCommentText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Add a comment or note... (Shift+Enter for new line, Enter to submit)"
          className="flex-1 px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-sm"
          rows={2}
        />
        <button
          onClick={handleSubmit}
          disabled={!commentText.trim()}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed font-medium text-sm"
        >
          Add
        </button>
      </div>
    </div>
  )
}
