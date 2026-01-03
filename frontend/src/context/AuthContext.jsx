"use client"

import { createContext, useState, useContext, useEffect } from "react"
import { authAPI } from "../services/api"

const AuthContext = createContext(null)

export const useAuth = () => {
    const context = useContext(AuthContext)
    if (!context) {
        throw new Error("useAuth must be used within AuthProvider")
    }
    return context
}

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const token = localStorage.getItem("token")
        const role = localStorage.getItem("role")
        const login = localStorage.getItem("login")
        const clientId = localStorage.getItem("clientId")

        if (token && role) {
            setUser({ token, role, login, clientId })
        }
        setLoading(false)
    }, [])

    const login = async (credentials) => {
        try {
            const response = await authAPI.login(credentials)
            const { token, role, login, clientId } = response.data

            localStorage.setItem("token", token)
            localStorage.setItem("role", role)
            localStorage.setItem("login", login)
            if (clientId) localStorage.setItem("clientId", clientId)

            setUser({ token, role, login, clientId })
            return { success: true, role }
        } catch (error) {
            console.error(error);
            const message = error.response?.data?.error || "Login ou mot de passe erronés"
            return { success: false, error: message }
        }
    }

    const logout = () => {
        localStorage.removeItem("token")
        localStorage.removeItem("role")
        localStorage.removeItem("login")
        localStorage.removeItem("clientId")
        setUser(null)
    }

    return <AuthContext.Provider value={{ user, login, logout, loading }}>{children}</AuthContext.Provider>
}
