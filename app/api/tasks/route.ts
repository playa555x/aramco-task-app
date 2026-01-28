import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// GET all tasks
export async function GET() {
  try {
    const tasks = await prisma.task.findMany({
      include: {
        comments: {
          orderBy: {
            timestamp: 'desc'
          }
        }
      },
      orderBy: {
        taskId: 'asc'
      }
    })
    return NextResponse.json(tasks)
  } catch (error) {
    console.error('Error fetching tasks:', error)
    return NextResponse.json({ error: 'Failed to fetch tasks' }, { status: 500 })
  }
}

// POST create new task
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const task = await prisma.task.create({
      data: {
        taskId: body.taskId,
        title: body.title,
        responsible: body.responsible,
        deadline: body.deadline,
        phase: body.phase,
        priority: body.priority,
        isCompleted: body.isCompleted || false
      },
      include: {
        comments: true
      }
    })
    return NextResponse.json(task)
  } catch (error) {
    console.error('Error creating task:', error)
    return NextResponse.json({ error: 'Failed to create task' }, { status: 500 })
  }
}
