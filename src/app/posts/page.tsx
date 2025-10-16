'use client'

import { useEffect, useState } from 'react'

type Post = {
  id: number
  title: string
  content: string | null
  createdAt: string
}

const PAGE_SIZE = 5

export default function PostsPage() {
  const [posts, setPosts] = useState<Post[]>([])
  const [page, setPage] = useState(1)

  useEffect(() => {
    fetch('/api/posts')
      .then((res) => res.json())
      .then((data) => setPosts(data))
  }, [])

  const totalPages = Math.ceil(posts.length / PAGE_SIZE)

  // Get posts for the current page
  const currentPosts = posts.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  function goToPrevPage() {
    setPage((p) => Math.max(p - 1, 1))
  }

  function goToNextPage() {
    setPage((p) => Math.min(p + 1, totalPages))
  }

  return (
    <main className="max-w-3xl mx-auto p-4 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-6">📚 All Posts</h1>

      {posts.length === 0 ? (
        <p className="text-center text-gray-500 py-20">No posts found.</p>
      ) : (
        <>
          <div className="space-y-6">
            {currentPosts.map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-lg shadow-md border border-gray-300"
              >
                <header className="flex items-center p-4 border-b border-gray-300">
                  <div className="w-12 h-12 rounded-full bg-gray-400 flex items-center justify-center text-white font-bold text-lg">
                    {post.title.charAt(0).toUpperCase()}
                  </div>
                  <div className="ml-4 flex-1">
                    <h2 className="font-semibold text-gray-900">{post.title}</h2>
                    <time
                      className="text-xs text-gray-500"
                      dateTime={post.createdAt}
                    >
                      {new Date(post.createdAt).toLocaleString(undefined, {
                        dateStyle: 'medium',
                        timeStyle: 'short',
                      })}
                    </time>
                  </div>
                  <button
                    aria-label="Post options"
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <circle cx="6" cy="10" r="2" />
                      <circle cx="10" cy="10" r="2" />
                      <circle cx="14" cy="10" r="2" />
                    </svg>
                  </button>
                </header>
                <div className="px-4 py-3 text-gray-800 whitespace-pre-wrap">
                  {post.content || 'No content available.'}
                </div>
                <footer className="flex items-center justify-around border-t border-gray-300 p-2 text-gray-600 text-sm select-none">
                  <button className="flex items-center space-x-2 hover:text-blue-600 transition-colors">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      viewBox="0 0 24 24"
                    >
                      <path d="M14 9l-3 3m0 0l-3-3m3 3V4m6 16h2a2 2 0 002-2v-5a2 2 0 00-2-2h-2m-6 4H6a2 2 0 01-2-2v-5a2 2 0 012-2h6" />
                    </svg>
                    <span>Like</span>
                  </button>
                  <button className="flex items-center space-x-2 hover:text-blue-600 transition-colors">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      viewBox="0 0 24 24"
                    >
                      <path d="M17 8h2a2 2 0 012 2v7a2 2 0 01-2 2h-5l-4 4v-4H7a2 2 0 01-2-2v-1" />
                    </svg>
                    <span>Comment</span>
                  </button>
                  <button className="flex items-center space-x-2 hover:text-blue-600 transition-colors">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      viewBox="0 0 24 24"
                    >
                      <path d="M4 12v-2a4 4 0 014-4h5a4 4 0 014 4v2m-9 4h6" />
                    </svg>
                    <span>Share</span>
                  </button>
                </footer>
              </article>
            ))}
          </div>

          {/* Pagination controls */}
          <div className="flex justify-center space-x-4 mt-8">
            <button
              onClick={goToPrevPage}
              disabled={page === 1}
              className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
            >
              Previous
            </button>
            <span className="flex items-center px-2">
              Page {page} of {totalPages}
            </span>
            <button
              onClick={goToNextPage}
              disabled={page === totalPages}
              className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </>
      )}
    </main>
  )
}
