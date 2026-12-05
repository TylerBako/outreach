const API_URL = import.meta.env.VITE_API_URL
const AUTH_URL = import.meta.env.VITE_NEON_AUTH_URL.replace(/\/$/,"")

async function getAuthToken(): Promise<string> {
    const response = await fetch(`${AUTH_URL}/token`, {
        credentials: "include",
    })

    const data = await response.json()

    if (!response.ok || !data.token) {
        throw new Error(data.message || "Unable to retrieve authentication token")
    }

    return data.token
}

export async function authenticatedFetch(
    path: string,
    options: RequestInit = {}
): Promise<Response> {
    const token = await getAuthToken()
        
        if (!token) {
            throw new Error("You must be signed in to perform this actions.")
        }

        const headers = new Headers(options.headers)

        headers.set("Authorization", `Bearer ${token}`)

        if(options.body && !headers.has("Content-Type")) {
            headers.set("Content-Type", "application/json")
        }

        return fetch(`${API_URL}${path}`, {
            ...options,
            headers,
        })
}