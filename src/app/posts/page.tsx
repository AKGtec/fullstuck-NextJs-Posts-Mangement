'use client'

import { useEffect, useState } from 'react'

type Post = {
  id: number
  title: string
  content: string | null
  createdAt: string
}

export default function PostsPage() {
  const [posts, setPosts] = useState<Post[]>([])

  useEffect(() => {
    fetch('/api/posts')
      .then((res) => res.json())
      .then((data) => setPosts(data))
  }, [])

  return (
    <main className="max-w-3xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">📚 All Posts</h1>

      {posts.length === 0 ? (
        <p>No posts found.</p>
      ) : (
        posts.map((post) => (
          <div key={post.id} className="border rounded p-4 mb-3">
            <h2 className="font-semibold text-lg">{post.title}</h2>
            <p className="text-gray-700">{post.content}</p>
            <small className="text-gray-400">
              {new Date(post.createdAt).toLocaleString()}
            </small>
          </div>
        ))
      )}
    </main>
  )
}
