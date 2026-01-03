"use client"

import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

const Navbar = () => {
    const { user, logout } = useAuth()
    const navigate = useNavigate()

    const handleLogout = () => {
        logout()
        navigate("/login")
    }

    return (
        <nav
            style={{
                background: "white",
                padding: "16px 24px",
                boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
                marginBottom: "24px",
            }}
        >
            <div
                style={{
                    maxWidth: "1200px",
                    margin: "0 auto",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                }}
            >
                <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
                    <h2 style={{ color: "#667eea" }}>eBank</h2>

                    {user?.role === "CLIENT" && (
                        <div style={{ display: "flex", gap: "16px" }}>
                            <Link to="/client" style={{ textDecoration: "none", color: "#333" }}>
                                Tableau de bord
                            </Link>
                            <Link to="/client/transfer" style={{ textDecoration: "none", color: "#333" }}>
                                Nouveau virement
                            </Link>
                        </div>
                    )}

                    {user?.role === "AGENT_GUICHET" && (
                        <div style={{ display: "flex", gap: "16px" }}>
                            <Link to="/agent" style={{ textDecoration: "none", color: "#333" }}>
                                Accueil
                            </Link>
                            <Link to="/agent/add-client" style={{ textDecoration: "none", color: "#333" }}>
                                Ajouter client
                            </Link>
                            <Link to="/agent/add-account" style={{ textDecoration: "none", color: "#333" }}>
                                Nouveau compte
                            </Link>
                        </div>
                    )}
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                    <span style={{ color: "#666" }}>Bonjour, {user?.login}</span>
                    <Link to="/change-password" style={{ textDecoration: "none", color: "#667eea" }}>
                        Changer mot de passe
                    </Link>
                    <button onClick={handleLogout} className="btn btn-secondary">
                        Déconnexion
                    </button>
                </div>
            </div>
        </nav>
    )
}

export default Navbar
