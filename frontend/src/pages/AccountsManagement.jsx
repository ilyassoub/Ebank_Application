"use client"

import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import Navbar from "../components/Navbar"
import { accountAPI } from "../services/api"

const AccountsManagement = () => {
    const [accounts, setAccounts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")
    const [success, setSuccess] = useState("")
    const navigate = useNavigate()

    useEffect(() => {
        loadAccounts()
    }, [])

    const loadAccounts = async () => {
        try {
            console.log("[v0] Fetching accounts...")
            const response = await accountAPI.getAll()
            console.log("[v0] Full response:", response)
            console.log("[v0] Response data:", response.data)

            let accountsData = []
            if (Array.isArray(response.data)) {
                accountsData = response.data
            } else if (response.data && Array.isArray(response.data.data)) {
                accountsData = response.data.data
            } else if (response.data && typeof response.data === "object") {
                accountsData = Object.values(response.data)
            }

            console.log("[v0] Processed accounts:", accountsData)
            setAccounts(accountsData)
        } catch (err) {
            console.error("[v0] Error loading accounts:", err)
            console.error("[v0] Error response:", err.response)
            setError("Erreur lors du chargement des comptes: " + (err.message || "Erreur inconnue"))
        } finally {
            setLoading(false)
        }
    }

    const updateStatus = async (rib, status) => {
        try {
            setError("")
            setSuccess("")
            await accountAPI.updateStatus(rib, status)
            setSuccess(`Compte ${status === "BLOCKED" ? "bloqué" : "clôturé"} avec succès`)
            await loadAccounts()
        } catch (err) {
            setError(err.response?.data?.error || "Erreur lors de la mise à jour du statut")
        }
    }

    if (loading) {
        return (
            <>
                <Navbar />
                <div style={{ padding: "48px", textAlign: "center", color: "white" }}>
                    <div style={{ fontSize: "18px" }}>Chargement des comptes...</div>
                </div>
            </>
        )
    }

    return (
        <>
            <Navbar />
            <div style={{ padding: "24px", maxWidth: "1200px", margin: "0 auto" }}>
                <h1 style={{ color: "white", marginBottom: "24px", fontSize: "32px", fontWeight: "bold" }}>
                    Gestion des comptes bancaires
                </h1>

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

                {success && (
                    <div
                        style={{
                            padding: "16px",
                            background: "#efe",
                            color: "#060",
                            borderRadius: "8px",
                            marginBottom: "24px",
                        }}
                    >
                        {success}
                    </div>
                )}

                {accounts.length === 0 && !loading && !error && (
                    <div
                        style={{
                            background: "white",
                            borderRadius: "12px",
                            padding: "48px",
                            textAlign: "center",
                        }}
                    >
                        <p style={{ color: "#666", marginBottom: "16px", fontSize: "18px" }}>Aucun compte bancaire trouvé</p>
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
                            onClick={() => navigate("/agent/add-account")}
                        >
                            Créer un compte
                        </button>
                    </div>
                )}

                {accounts.length > 0 && (
                    <div style={{ background: "white", borderRadius: "12px", overflow: "hidden" }}>
                        <div style={{ overflowX: "auto" }}>
                            <table style={{ width: "100%", borderCollapse: "collapse" }}>
                                <thead>
                                <tr style={{ background: "#f9fafb", borderBottom: "2px solid #e5e7eb" }}>
                                    <th style={{ padding: "16px", textAlign: "left", fontWeight: "600", color: "#374151" }}>RIB</th>
                                    <th style={{ padding: "16px", textAlign: "right", fontWeight: "600", color: "#374151" }}>Solde</th>
                                    <th style={{ padding: "16px", textAlign: "center", fontWeight: "600", color: "#374151" }}>
                                        Statut
                                    </th>
                                    <th style={{ padding: "16px", textAlign: "center", fontWeight: "600", color: "#374151" }}>
                                        Actions
                                    </th>
                                </tr>
                                </thead>
                                <tbody>
                                {accounts.map((account) => (
                                    <tr key={account.id || account.rib} style={{ borderBottom: "1px solid #f0f0f0" }}>
                                        <td style={{ padding: "16px", fontFamily: "monospace", color: "#111827" }}>{account.rib}</td>
                                        <td style={{ padding: "16px", textAlign: "right", fontWeight: "600", color: "#111827" }}>
                                            {(account.amount || 0).toFixed(2)} DH
                                        </td>
                                        <td style={{ padding: "16px", textAlign: "center" }}>
                        <span
                            style={{
                                padding: "6px 12px",
                                borderRadius: "12px",
                                fontSize: "12px",
                                fontWeight: "600",
                                background:
                                    account.status === "OPENED"
                                        ? "#dcfce7"
                                        : account.status === "BLOCKED"
                                            ? "#fed7aa"
                                            : "#fecaca",
                                color:
                                    account.status === "OPENED"
                                        ? "#166534"
                                        : account.status === "BLOCKED"
                                            ? "#9a3412"
                                            : "#991b1b",
                            }}
                        >
                          {account.status === "OPENED" ? "OUVERT" : account.status === "BLOCKED" ? "BLOQUÉ" : "CLÔTURÉ"}
                        </span>
                                        </td>
                                        <td style={{ padding: "16px", textAlign: "center" }}>
                                            <div style={{ display: "flex", gap: "8px", justifyContent: "center", flexWrap: "wrap" }}>
                                                {account.status === "OPENED" && (
                                                    <>
                                                        <button
                                                            style={{
                                                                padding: "8px 16px",
                                                                background: "#f59e0b",
                                                                color: "white",
                                                                border: "none",
                                                                borderRadius: "6px",
                                                                cursor: "pointer",
                                                                fontSize: "14px",
                                                            }}
                                                            onClick={() => updateStatus(account.rib, "BLOCKED")}
                                                        >
                                                            Bloquer
                                                        </button>
                                                        <button
                                                            style={{
                                                                padding: "8px 16px",
                                                                background: "#ef4444",
                                                                color: "white",
                                                                border: "none",
                                                                borderRadius: "6px",
                                                                cursor: "pointer",
                                                                fontSize: "14px",
                                                            }}
                                                            onClick={() => {
                                                                if (window.confirm("Êtes-vous sûr de vouloir clôturer ce compte ?")) {
                                                                    updateStatus(account.rib, "CLOSED")
                                                                }
                                                            }}
                                                        >
                                                            Clôturer
                                                        </button>
                                                    </>
                                                )}
                                                {account.status === "BLOCKED" && (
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
                                                        onClick={() => updateStatus(account.rib, "OPENED")}
                                                    >
                                                        Débloquer
                                                    </button>
                                                )}
                                                {account.status === "CLOSED" && (
                                                    <span style={{ color: "#9ca3af", fontSize: "14px", fontStyle: "italic" }}>
                              Compte clôturé
                            </span>
                                                )}
                                            </div>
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

export default AccountsManagement
