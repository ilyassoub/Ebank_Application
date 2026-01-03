import axios from "axios"

const API_URL = "http://localhost:8087/api"

const api = axios.create({
    baseURL: API_URL,
    headers: {
        "Content-Type": "application/json",
    },
})

// Add token to requests
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token")
        if (token) {
            config.headers.Authorization = `Bearer ${token}`
        }
        return config
    },
    (error) => {
        return Promise.reject(error)
    },
)

// Handle expired token
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem("token")
            localStorage.removeItem("role")
            localStorage.removeItem("login")
            window.location.href = "/login"
        }
        return Promise.reject(error)
    },
)

export const authAPI = {
    login: (credentials) => api.post("/auth/login", credentials),
    changePassword: (data) => api.post("/auth/change-password", data),
}

export const clientAPI = {
    create: (data) => api.post("/clients", data),
    getAll: () => api.get("/clients"),
    getDetails: (id) => api.get(`/clients/${id}`),
}

export const accountAPI = {
    create: (data) => api.post("/accounts", data),
    getDashboard: (rib, page = 0, size = 10) => {
        const params = new URLSearchParams({ page, size })
        if (rib) params.append("rib", rib)
        return api.get(`/accounts/dashboard?${params}`)
    },
    getMyAccounts: () => api.get("/accounts/my-accounts"),
    getAll: () => api.get("/accounts"),
    updateStatus: (rib, status) => api.put("/accounts/status", { rib, status }),
}

export const transferAPI = {
    execute: (data) => api.post("/transfers", data),
}

export default api
