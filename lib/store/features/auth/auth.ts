const USERS_KEY = 'next-store-users'

interface StoredUser {
    username: string
    email: string
    passwordHash: string
}

type AuthResult =
    | { success: true; token: string; email: string }
    | { success: false; error: string }

function getUsers(): StoredUser[] {
    if (typeof window === 'undefined') return []
    const raw = localStorage.getItem(USERS_KEY)
    if (!raw) return []
    try {
        return JSON.parse(raw)
    } catch {
        return []
    }
}

function saveUsers(users: StoredUser[]) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

function hashPassword(password: string): string {
    let hash = 0
    for (let i = 0; i < password.length; i++) {
        const char = password.charCodeAt(i)
        hash = (hash << 5) - hash + char
        hash |= 0
    }
    return hash.toString(36)
}

function generateToken(username: string): string {
    return btoa(JSON.stringify({ sub: username, iat: Date.now() }))
}

export type { AuthResult }

export function registerUser(username: string, email: string, password: string): AuthResult {
    const users = getUsers()

    if (users.some((u) => u.username === username)) {
        return { success: false, error: 'Username is already taken' }
    }

    if (users.some((u) => u.email === email)) {
        return { success: false, error: 'Email is already registered' }
    }

    users.push({ username, email, passwordHash: hashPassword(password) })
    saveUsers(users)

    return { success: true, token: generateToken(username), email }
}

export function loginUser(username: string, password: string): AuthResult {
    const users = getUsers()
    const user = users.find((u) => u.username === username)

    if (!user) {
        return { success: false, error: 'Invalid username or password' }
    }

    if (user.passwordHash !== hashPassword(password)) {
        return { success: false, error: 'Invalid username or password' }
    }

    return { success: true, token: generateToken(username), email: user.email }
}
