const COOKIE_NAME = 'firebase-session'

export function setSessionCookie(uid: string) {
    document.cookie = `${COOKIE_NAME}=${uid}; path=/; max-age=86400; SameSite=Lax`
}

export function clearSessionCookie() {
    document.cookie = `${COOKIE_NAME}=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT`
}
