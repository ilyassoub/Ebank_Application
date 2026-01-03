"use client"

import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import Navbar from "../components/Navbar"
import { clientAPI } from "../services/api"

const ClientsList = () => {
    const [clients, setClients] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")
    const navigate = useNavigate()

    useEffect(() => {
        loadClients()
    }, [])

    const loadClients = async () => {
        try {
            console.log("[v0] Fetching clients...")
            const response = await clientAPI.getAll()
            console.log("[v0] Full response:", response)
            console.log("[v0] Response data:", response.data)

            let clientsData = []
            if (Array.isArray(response.data)) {
                clientsData = response.data
            } else if (response.data && Array.isArray(response.data.data)) {
                clientsData = response.data.data
            } else if (response.data && typeof response.data === "object") {
                clientsData = Object.values(response.data)
            }

            console.log("[v0] Processed clients:", clientsData)
            setClients(clientsData)
        } catch (err) {
            console.error("[v0] Error loading clients:", err)
            console.error("[v0] Error response:", err.response)
            setError("Erreur lors du chargement des clients: " + (err.message || "Erreur inconnue"))
        } finally {
            setLoading(false)
        }
    }

    if (loading) {
        return (
            <>
                <Navbar />
                <div style={{ padding: "48px", textAlign: "center", color: "white" }}>
                    <div style={{ fontSize: "18px" }}>Chargement des clients...</div>
                </div>
            </>
        )
    }

    return (
        <>
            <Navbar />
            <div style={{ padding: "24px", maxWidth: "1200px", margin: "0 auto" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
                    <h1 style={{ color: "white", fontSize: "32px", fontWeight: "bold" }}>Liste des clients</h1>
                    <button
                        style={{
                            padding: "12px 24px",
                            background: "#4f46e5",
                            color: "white",
                            border: "none",
                            borderRadius: "8px",
                            cursor: "pointer",
                            fontSize: "16px",
                            fontWeight: "500",
                        }}
                        onClick={() => navigate("/agent/add-client")}
                    >
                        Nouveau client
                    </button>
                </div>

                {error && (
                    <div
                        style={{
                            padding: "16px",
                            background: "#fee",
                            color: "#c00",
                            borderRadius: "8px",
                            marginBottom: "24px",
                        }}
                    >
                        {error}
                    </div>
                )}

                {clients.length === 0 && !loading && !error && (
                    <div
                        style={{
                            background: "white",
                            borderRadius: "12px",
                            padding: "48px",
                            textAlign: "center",
                        }}
                    >
                        <p style={{ color: "#666", marginBottom: "16px", fontSize: "18px" }}>Aucun client trouvé</p>
                        <button
                            style={{
                                padding: "12px 24px",
                                background: "#4f46e5",
                                color: "white",
                                border: "none",
                                borderRadius: "8px",
                                cursor: "pointer",
                                fontSize: "16px",
                            }}
                            onClick={() => navigate("/agent/add-client")}
                        >
                            Ajouter un client
                        </button>
                    </div>
                )}

                {clients.length > 0 && (
                    <div style={{ background: "white", borderRadius: "12px", overflow: "hidden" }}>
                        <div style={{ overflowX: "auto" }}>
                            <table style={{ width: "100%", borderCollapse: "collapse" }}>
                                <thead>
                                <tr style={{ background: "#f9fafb", borderBottom: "2px solid #e5e7eb" }}>
                                    <th style={{ padding: "16px", textAlign: "left", fontWeight: "600", color: "#374151" }}>
                                        Nom complet
                                    </th>
                                    <th style={{ padding: "16px", textAlign: "left", fontWeight: "600", color: "#374151" }}>
                                        Numéro ID
                                    </th>
                                    <th style={{ padding: "16px", textAlign: "left", fontWeight: "600", color: "#374151" }}>Email</th>
                                    <th style={{ padding: "16px", textAlign: "left", fontWeight: "600", color: "#374151" }}>
                                        Date de naissance
                                    </th>
                                    <th style={{ padding: "16px", textAlign: "center", fontWeight: "600", color: "#374151" }}>
                                        Actions
                                    </th>
                                </tr>
                                </thead>
                                <tbody>
                                {clients.map((client) => (
                                    <tr key={client.client_id || client.clientId} style={{ borderBottom: "1px solid #f0f0f0" }}>
                                        <td style={{ padding: "16px", color: "#111827" }}>
                                            {client.prenom} {client.nom}
                                        </td>
                                        <td style={{ padding: "16px", color: "#6b7280", fontFamily: "monospace" }}>
                                            {client.num_id || client.numId}
                                        </td>
                                        <td style={{ padding: "16px", color: "#6b7280" }}>{client.email}</td>
                                        <td style={{ padding: "16px", color: "#6b7280" }}>
                                            {new Date(client.date_naissance || client.dateNaissance).toLocaleDateString("fr-FR")}
                                        </td>
                                        <td style={{ padding: "16px", textAlign: "center" }}>
                                            <button
                                                style={{
                                                    padding: "8px 16px",
                                                    background: "#4f46e5",
                                                    color: "white",
                                                    border: "none",
                                                    borderRadius: "6px",
                                                    cursor: "pointer",
                                                    fontSize: "14px",
                                                }}
                                                onClick={() => navigate(`/agent/clients/${client.client_id || client.clientId}`)}
                                            >
                                                Détails
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>
        </>
    )
}

export default ClientsList
