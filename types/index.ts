export interface Task {
  id: string
  taskId: string
  title: string
  responsible: string
  deadline: string
  phase: string
  priority?: string
  isCompleted: boolean
  createdAt: Date
  updatedAt: Date
  comments: Comment[]
}

export interface Comment {
  id: string
  commentId: string
  taskId: string
  text: string
  timestamp: Date
  createdAt: Date
}

export interface Phase {
  name: string
  date?: string
  tasks: Task[]
}
