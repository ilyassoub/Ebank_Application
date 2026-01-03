"use client"

import { useState } from "react"
import { useNavigate } from "react-router-dom"
import Navbar from "../components/Navbar"
import { authAPI } from "../services/api"
import { useAuth } from "../context/AuthContext"

const ChangePassword = () => {
    const [passwords, setPasswords] = useState({ oldPassword: "", newPassword: "", confirmPassword: "" })
    const [error, setError] = useState("")
    const [success, setSuccess] = useState("")
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()
    const { user } = useAuth()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError("")
        setSuccess("")

        if (passwords.newPassword !== passwords.confirmPassword) {
            setError("Les mots de passe ne correspondent pas")
            return
        }

        if (passwords.newPassword.length < 6) {
            setError("Le mot de passe doit contenir au moins 6 caractères")
            return
        }

        setLoading(true)

        try {
            await authAPI.changePassword({
                oldPassword: passwords.oldPassword,
                newPassword: passwords.newPassword,
            })
            setSuccess("Mot de passe changé avec succès")
            setTimeout(() => {
                navigate(user.role === "CLIENT" ? "/client" : "/agent")
            }, 2000)
        } catch (err) {
            setError(err.response?.data?.error || "Erreur lors du changement de mot de passe")
        } finally {
            setLoading(false)
        }
    }

    return (
        <>
            <Navbar />
            <div className="container">
                <div className="card" style={{ maxWidth: "500px", margin: "0 auto" }}>
                    <h2 style={{ marginBottom: "24px" }}>Changer mot de passe</h2>

                    {error && <div className="error-message">{error}</div>}
                    {success && <div className="success-message">{success}</div>}

                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label>Ancien mot de passe</label>
                            <input
                                type="password"
                                value={passwords.oldPassword}
                                onChange={(e) => setPasswords({ ...passwords, oldPassword: e.target.value })}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Nouveau mot de passe</label>
                            <input
                                type="password"
                                value={passwords.newPassword}
                                onChange={(e) => setPasswords({ ...passwords, newPassword: e.target.value })}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Confirmer le mot de passe</label>
                            <input
                                type="password"
                                value={passwords.confirmPassword}
                                onChange={(e) => setPasswords({ ...passwords, confirmPassword: e.target.value })}
                                required
                            />
                        </div>

                        <button type="submit" className="btn btn-primary" disabled={loading}>
                            {loading ? "Changement..." : "Changer le mot de passe"}
                        </button>
                    </form>
                </div>
            </div>
        </>
    )
}

export default ChangePassword
