'use client'

import { useEffect, useState } from 'react'

type Post = {
  id: number
  title: string
  content: string | null
  createdAt: string
}

export default function HomePage() {
  const [posts, setPosts] = useState<Post[]>([])
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')

  // Fetch posts
  const fetchPosts = async () => {
    const res = await fetch('/api/posts')
    const data = await res.json()
    setPosts(data)
  }

  useEffect(() => {
    fetchPosts()
  }, [])

  // Add post
  const addPost = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return

    await fetch('/api/posts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, content }),
    })

    setTitle('')
    setContent('')
    fetchPosts()
  }

  return (
    <main className="max-w-2xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4 text-center">📝 Manage Posts</h1>

      {/* Add Post Form */}
      <form onSubmit={addPost} className="mb-6">
        <input
          type="text"
          placeholder="Post title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border p-2 mb-2 rounded"
        />
        <textarea
          placeholder="Post content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="w-full border p-2 mb-2 rounded"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Add Post
        </button>
      </form>

      {/* List of Posts */}
      <div>
        {posts.map((post) => (
          <div key={post.id} className="border rounded p-3 mb-3">
            <h2 className="font-semibold">{post.title}</h2>
            <p className="text-sm text-gray-700">{post.content}</p>
            <p className="text-xs text-gray-400 mt-1">
              {new Date(post.createdAt).toLocaleString()}
            </p>
          </div>
        ))}
      </div>
    </main>
  )
}
