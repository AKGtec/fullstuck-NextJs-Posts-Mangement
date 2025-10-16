import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// ✅ GET all posts
export async function GET() {
  try {
    const posts = await prisma.post.findMany({
      orderBy: { createdAt: 'desc' },
    })
    return NextResponse.json(posts)
  } catch (error) {
    return NextResponse.json({ error: 'Error fetching posts' }, { status: 500 })
  }
}

// ✅ POST new post
export async function POST(request: Request) {
  try {
    const data = await request.json()
    const { title, content } = data

    if (!title || title.trim() === '') {
      return NextResponse.json({ error: 'Title is required' }, { status: 400 })
    }

    const newPost = await prisma.post.create({
      data: { title, content },
    })

    return NextResponse.json(newPost, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: 'Error creating post' }, { status: 500 })
  }
}
