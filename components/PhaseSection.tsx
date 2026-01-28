import { Phase } from '@/types'
import TaskRow from './TaskRow'

interface PhaseSectionProps {
  phase: Phase
  onTaskUpdate: (taskId: string, isCompleted: boolean) => void
  onCommentAdd: (taskId: string, text: string) => void
  onCommentDelete: (commentId: string) => void
}

export default function PhaseSection({
  phase,
  onTaskUpdate,
  onCommentAdd,
  onCommentDelete
}: PhaseSectionProps) {
  if (phase.tasks.length === 0) return null

  return (
    <div className="border-b border-gray-200 last:border-b-0">
      {/* Phase Header */}
      <div className="bg-gray-800 text-white p-4">
        <h2 className="text-lg font-bold">{phase.name}</h2>
        {phase.date && (
          <p className="text-gray-300 text-sm mt-1">{phase.date}</p>
        )}
      </div>

      {/* Tasks */}
      <div>
        {phase.tasks.map((task) => (
          <TaskRow
            key={task.taskId}
            task={task}
            onTaskUpdate={onTaskUpdate}
            onCommentAdd={onCommentAdd}
            onCommentDelete={onCommentDelete}
          />
        ))}
      </div>
    </div>
  )
}
