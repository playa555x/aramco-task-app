import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// POST create new comment
export async function POST(request: Request) {
  try {
    const body = await request.json()

    const comment = await prisma.comment.create({
      data: {
        commentId: body.commentId || `comment-${Date.now()}`,
        taskId: body.taskId,
        text: body.text,
        timestamp: body.timestamp ? new Date(body.timestamp) : new Date()
      }
    })

    return NextResponse.json(comment)
  } catch (error) {
    console.error('Error creating comment:', error)
    return NextResponse.json({ error: 'Failed to create comment' }, { status: 500 })
  }
}

// GET all comments for a task
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const taskId = searchParams.get('taskId')

    if (!taskId) {
      return NextResponse.json({ error: 'taskId is required' }, { status: 400 })
    }

    const comments = await prisma.comment.findMany({
      where: { taskId },
      orderBy: {
        timestamp: 'desc'
      }
    })

    return NextResponse.json(comments)
  } catch (error) {
    console.error('Error fetching comments:', error)
    return NextResponse.json({ error: 'Failed to fetch comments' }, { status: 500 })
  }
}
