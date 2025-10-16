'use client'

import { useEffect, useState } from 'react'
import { useAuth } from './context/AuthContext'
import Header from './components/Header'

type Post = {
  id: number
  title: string
  content: string | null
  createdAt: string
}

export default function HomePage() {
  const { user, isLoading } = useAuth()
  const [posts, setPosts] = useState<Post[]>([])
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')

  // Fetch posts
  const fetchPosts = async () => {
    try {
      const res = await fetch('/api/posts')
      if (res.ok) {
        const data = await res.json()
        setPosts(data)
      }
    } catch (error) {
      console.error('Error fetching posts:', error)
    }
  }

  useEffect(() => {
    fetchPosts()
  }, [])

  // Add post
  const addPost = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return

    try {
      const res = await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, content }),
      })

      if (res.ok) {
        setTitle('')
        setContent('')
        fetchPosts()
      }
    } catch (error) {
      console.error('Error creating post:', error)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <div className="flex-grow flex justify-center items-center">
          <div className="text-lg font-medium text-gray-600">Loading...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-white">
      <Header />

      <main className="max-w-3xl mx-auto p-6 sm:p-8">
        <h1 className="text-3xl font-extrabold mb-8 text-center text-indigo-700">📝 Manage Posts</h1>

        {user ? (
          <>
            {/* Add Post Form */}
            <form
              onSubmit={addPost}
              className="mb-10 bg-white p-6 rounded-xl shadow-lg border border-indigo-200"
            >
              <input
                type="text"
                placeholder="Post title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full border border-indigo-300 p-3 rounded-md mb-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                required
              />
              <textarea
                placeholder="Post content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full border border-indigo-300 p-3 rounded-md mb-6 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition resize-none"
                rows={5}
              />
              <button
                type="submit"
                className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
              >
                Add Post
              </button>
            </form>

            {/* List of Posts */}
            <div className="space-y-6">
              {posts.length === 0 ? (
                <div className="bg-white p-8 rounded-xl shadow-md text-center text-indigo-400 font-medium">
                  No posts yet. Create your first post above!
                </div>
              ) : (
                posts.map((post) => (
                  <article
                    key={post.id}
                    className="bg-white rounded-xl border border-indigo-200 shadow-md p-6 hover:shadow-lg transition-shadow"
                  >
                    <h2 className="font-bold text-2xl text-indigo-900 mb-2 truncate">{post.title}</h2>
                    <p className="text-gray-700 mb-4 whitespace-pre-wrap">{post.content}</p>
                    <time
                      className="text-xs text-indigo-400 block text-right"
                      dateTime={post.createdAt}
                    >
                      {new Date(post.createdAt).toLocaleString(undefined, {
                        dateStyle: 'medium',
                        timeStyle: 'short',
                      })}
                    </time>
                  </article>
                ))
              )}
            </div>
          </>
        ) : (
          <div className="max-w-md mx-auto bg-white p-10 rounded-xl shadow-lg text-center">
            <h2 className="text-2xl font-bold mb-5 text-indigo-700">Welcome to Posts App</h2>
            <p className="text-gray-600 mb-6">Please log in to create and view posts.</p>
            <div className="flex justify-center gap-4">
              <a
                href="/auth/login"
                className="bg-indigo-600 px-5 py-2 rounded-lg text-white font-semibold hover:bg-indigo-700 transition"
              >
                Login
              </a>
              <a
                href="/auth/register"
                className="bg-gray-500 px-5 py-2 rounded-lg text-white font-semibold hover:bg-gray-600 transition"
              >
                Register
              </a>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
