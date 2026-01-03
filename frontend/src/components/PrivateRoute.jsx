"use client"

import { Navigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

const PrivateRoute = ({ children, allowedRoles }) => {
    const { user, loading } = useAuth()

    if (loading) {
        return <div style={{ textAlign: "center", padding: "50px" }}>Chargement...</div>
    }

    if (!user) {
        return <Navigate to="/login" replace />
    }

    if (allowedRoles && !allowedRoles.includes(user.role)) {
        return (
            <div className="container" style={{ marginTop: "50px" }}>
                <div className="card">
                    <div className="error-message">
                        Vous n'avez pas le droit d'accéder à cette fonctionnalité. Veuillez contacter votre administrateur.
                    </div>
                </div>
            </div>
        )
    }

    return children
}

export default PrivateRoute
