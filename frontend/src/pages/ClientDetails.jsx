"use client"

import { useState, useEffect } from "react"
import { useParams, useNavigate } from "react-router-dom"
import Navbar from "../components/Navbar"
import { clientAPI, accountAPI } from "../services/api"

const ClientDetails = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    const [client, setClient] = useState(null)
    const [accounts, setAccounts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    useEffect(() => {
        loadClientDetails()
    }, [id])

    const loadClientDetails = async () => {
        try {
            console.log("[v0] Fetching client details for ID:", id)
            const response = await clientAPI.getDetails(id)
            console.log("[v0] Full client response:", response)
            console.log("[v0] Response data:", response.data)

            let clientData = null
            if (response.data) {
                if (response.data.client_id || response.data.clientId) {
                    clientData = response.data
                } else if (response.data.data && (response.data.data.client_id || response.data.data.clientId)) {
                    clientData = response.data.data
                } else if (response.data.client && (response.data.client.client_id || response.data.client.clientId)) {
                    clientData = response.data.client
                }
            }

            console.log("[v0] Processed client data:", clientData)

            if (!clientData) {
                throw new Error("Client data not found in response")
            }

            setClient(clientData)

            if (clientData.accounts && Array.isArray(clientData.accounts)) {
                setAccounts(clientData.accounts)
            } else {
                // Try to fetch accounts separately if not included
                try {
                    const accountsResponse = await accountAPI.getAll()
                    console.log("[v0] Accounts response:", accountsResponse)

                    let accountsData = []
                    if (Array.isArray(accountsResponse.data)) {
                        accountsData = accountsResponse.data
                    } else if (accountsResponse.data && Array.isArray(accountsResponse.data.data)) {
                        accountsData = accountsResponse.data.data
                    } else if (accountsResponse.data && typeof accountsResponse.data === "object") {
                        accountsData = Object.values(accountsResponse.data)
                    }

                    // Filter accounts for this client
                    const clientAccounts = accountsData.filter(
                        (acc) => acc.client_id === clientData.client_id || acc.clientId === clientData.clientId,
                    )
                    setAccounts(clientAccounts)
                } catch (err) {
                    console.error("[v0] Error loading accounts:", err)
                }
            }
        } catch (err) {
            console.error("[v0] Error loading client details:", err)
            console.error("[v0] Error response:", err.response)
            setError("Erreur lors du chargement des détails: " + (err.message || "Erreur inconnue"))
        } finally {
            setLoading(false)
        }
    }

    if (loading) {
        return (
            <>
                <Navbar />
                <div style={{ padding: "48px", textAlign: "center", color: "white" }}>
                    <div style={{ fontSize: "18px" }}>Chargement des détails...</div>
                </div>
            </>
        )
    }

    if (error || !client) {
        return (
            <>
                <Navbar />
                <div style={{ padding: "24px", maxWidth: "1200px", margin: "0 auto" }}>
                    <div
                        style={{
                            padding: "16px",
                            background: "#fee",
                            color: "#c00",
                            borderRadius: "8px",
                            marginBottom: "24px",
                        }}
                    >
                        {error || "Client introuvable"}
                    </div>
                    <button
                        style={{
                            padding: "12px 24px",
                            background: "#6b7280",
                            color: "white",
                            border: "none",
                            borderRadius: "8px",
                            cursor: "pointer",
                        }}
                        onClick={() => navigate("/agent/clients")}
                    >
                        Retour à la liste
                    </button>
                </div>
            </>
        )
    }

    return (
        <>
            <Navbar />
            <div style={{ padding: "24px", maxWidth: "1200px", margin: "0 auto" }}>
                <button
                    style={{
                        padding: "12px 24px",
                        background: "#6b7280",
                        color: "white",
                        border: "none",
                        borderRadius: "8px",
                        cursor: "pointer",
                        marginBottom: "24px",
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                    }}
                    onClick={() => navigate("/agent/clients")}
                >
                    ← Retour à la liste
                </button>

                <div style={{ background: "white", borderRadius: "12px", padding: "32px", marginBottom: "24px" }}>
                    <h2 style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "24px", color: "#111827" }}>
                        Informations du client
                    </h2>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "24px" }}>
                        <div>
                            <div style={{ fontSize: "14px", fontWeight: "600", color: "#6b7280", marginBottom: "4px" }}>
                                Nom complet :
                            </div>
                            <div style={{ fontSize: "16px", color: "#111827" }}>
                                {client.prenom} {client.nom}
                            </div>
                        </div>
                        <div>
                            <div style={{ fontSize: "14px", fontWeight: "600", color: "#6b7280", marginBottom: "4px" }}>
                                Numéro d'identité :
                            </div>
                            <div style={{ fontSize: "16px", color: "#111827", fontFamily: "monospace" }}>
                                {client.num_id || client.numId || "N/A"}
                            </div>
                        </div>
                        <div>
                            <div style={{ fontSize: "14px", fontWeight: "600", color: "#6b7280", marginBottom: "4px" }}>Email :</div>
                            <div style={{ fontSize: "16px", color: "#111827" }}>{client.email || "N/A"}</div>
                        </div>
                        <div>
                            <div style={{ fontSize: "14px", fontWeight: "600", color: "#6b7280", marginBottom: "4px" }}>
                                Date de naissance :
                            </div>
                            <div style={{ fontSize: "16px", color: "#111827" }}>
                                {client.date_naissance || client.dateNaissance
                                    ? new Date(client.date_naissance || client.dateNaissance).toLocaleDateString("fr-FR")
                                    : "N/A"}
                            </div>
                        </div>
                        <div>
                            <div style={{ fontSize: "14px", fontWeight: "600", color: "#6b7280", marginBottom: "4px" }}>
                                Adresse :
                            </div>
                            <div style={{ fontSize: "16px", color: "#111827" }}>{client.adresse || "N/A"}</div>
                        </div>
                        <div>
                            <div style={{ fontSize: "14px", fontWeight: "600", color: "#6b7280", marginBottom: "4px" }}>
                                Adresse postale :
                            </div>
                            <div style={{ fontSize: "16px", color: "#111827" }}>
                                {client.address_postal || client.addressPostal || "N/A"}
                            </div>
                        </div>
                    </div>
                </div>

                <div style={{ background: "white", borderRadius: "12px", padding: "32px" }}>
                    <h2 style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "24px", color: "#111827" }}>
                        Comptes bancaires
                    </h2>
                    {accounts.length === 0 ? (
                        <p style={{ color: "#6b7280", fontSize: "16px" }}>Aucun compte bancaire</p>
                    ) : (
                        <div style={{ overflowX: "auto" }}>
                            <table style={{ width: "100%", borderCollapse: "collapse" }}>
                                <thead>
                                <tr style={{ background: "#f9fafb", borderBottom: "2px solid #e5e7eb" }}>
                                    <th style={{ padding: "12px", textAlign: "left", fontWeight: "600", color: "#374151" }}>RIB</th>
                                    <th style={{ padding: "12px", textAlign: "left", fontWeight: "600", color: "#374151" }}>Type</th>
                                    <th style={{ padding: "12px", textAlign: "right", fontWeight: "600", color: "#374151" }}>Solde</th>
                                    <th style={{ padding: "12px", textAlign: "center", fontWeight: "600", color: "#374151" }}>
                                        Statut
                                    </th>
                                </tr>
                                </thead>
                                <tbody>
                                {accounts.map((account) => (
                                    <tr
                                        key={account.bank_account_id || account.bankAccountId}
                                        style={{ borderBottom: "1px solid #f0f0f0" }}
                                    >
                                        <td style={{ padding: "12px", color: "#111827", fontFamily: "monospace" }}>
                                            {account.rib || "N/A"}
                                        </td>
                                        <td style={{ padding: "12px", color: "#6b7280" }}>
                                            {account.type_compte || account.typeCompte || "N/A"}
                                        </td>
                                        <td style={{ padding: "12px", color: "#111827", textAlign: "right", fontWeight: "600" }}>
                                            {account.solde !== undefined && account.solde !== null
                                                ? `${Number.parseFloat(account.solde).toFixed(2)} DH`
                                                : "N/A"}
                                        </td>
                                        <td style={{ padding: "12px", textAlign: "center" }}>
                        <span
                            style={{
                                padding: "4px 12px",
                                borderRadius: "999px",
                                fontSize: "14px",
                                fontWeight: "500",
                                background: account.status === "ACTIVE" ? "#d1fae5" : "#fee2e2",
                                color: account.status === "ACTIVE" ? "#065f46" : "#991b1b",
                            }}
                        >
                          {account.status || "N/A"}
                        </span>
                                        </td>
                                    </tr>
                                ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </>
    )
}

export default ClientDetails
