import jwt from 'jsonwebtoken'

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key'

export interface UserPayload {
  userId: number
  email: string
  iat?: number
  exp?: number
}

export function generateToken(payload: Omit<UserPayload, 'iat' | 'exp'>): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '24h' })
}

export function verifyToken(token: string): UserPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as UserPayload
  } catch {
    return null
  }
}

export function getTokenFromRequest(request: Request): string | null {
  // Try to get from Authorization header first
  const authHeader = request.headers.get('Authorization')
  if (authHeader?.startsWith('Bearer ')) {
    return authHeader.substring(7)
  }

  // Try to get from cookie (if using cookies)
  const cookieHeader = request.headers.get('Cookie') || ''
  const cookies = cookieHeader.split(';').reduce((acc, cookie) => {
    const [name, value] = cookie.trim().split('=')
    acc[name] = value
    return acc
  }, {} as Record<string, string>)

  return cookies['auth-token'] || null
}

export async function getUserFromToken(request: Request) {
  const token = getTokenFromRequest(request)
  if (!token) return null

  const payload = verifyToken(token)
  return payload
}
