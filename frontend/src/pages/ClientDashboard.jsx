"use client"

import { useState, useEffect } from "react"
import Navbar from "../components/Navbar"
import { accountAPI } from "../services/api"

const ClientDashboard = () => {
    const [dashboard, setDashboard] = useState(null)
    const [accounts, setAccounts] = useState([])
    const [selectedRib, setSelectedRib] = useState("")
    const [currentPage, setCurrentPage] = useState(0)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    useEffect(() => {
        loadAccounts()
    }, [])

    useEffect(() => {
        if (selectedRib || accounts.length > 0) {
            loadDashboard(selectedRib, currentPage)
        }
    }, [selectedRib, currentPage])

    const loadAccounts = async () => {
        console.log("[v0] Loading client accounts...")
        try {
            const response = await accountAPI.getMyAccounts()
            console.log("[v0] Accounts loaded:", response.data)
            const accountsData = response.data || []
            setAccounts(accountsData)
            if (accountsData.length > 0 && !selectedRib) {
                setSelectedRib(accountsData[0].rib)
            } else if (accountsData.length === 0) {
                setLoading(false)
            }
        } catch (err) {
            console.error("[v0] Error loading accounts:", err)
            setError("Erreur lors du chargement des comptes")
            setLoading(false)
        }
    }

    const loadDashboard = async (rib, page) => {
        console.log("[v0] Loading dashboard for RIB:", rib, "page:", page)
        setLoading(true)
        setError("")
        try {
            const response = await accountAPI.getDashboard(rib, page, 10)
            console.log("[v0] Dashboard loaded:", response.data)
            setDashboard(response.data)
        } catch (err) {
            console.error("[v0] Error loading dashboard:", err)
            setError(err.response?.data?.error || "Erreur lors du chargement du tableau de bord")
        } finally {
            setLoading(false)
        }
    }

    const handleAccountChange = (e) => {
        setSelectedRib(e.target.value)
        setCurrentPage(0)
    }

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleString("fr-FR", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        })
    }

    const formatAmount = (amount) => {
        return new Intl.NumberFormat("fr-MA", {
            style: "currency",
            currency: "MAD",
        }).format(amount)
    }

    if (loading && !dashboard) {
        return (
            <>
                <Navbar />
                <div className="container" style={{ textAlign: "center", marginTop: "50px" }}>
                    Chargement...
                </div>
            </>
        )
    }

    return (
        <>
            <Navbar />
            <div className="container">
                <h1 style={{ marginBottom: "24px", color: "white" }}>Tableau de bord</h1>

                {error && (
                    <div className="card">
                        <div className="error-message">{error}</div>
                    </div>
                )}

                {accounts.length === 0 ? (
                    <div className="card">
                        <p>Vous n'avez pas encore de compte bancaire.</p>
                    </div>
                ) : (
                    <>
                        {accounts.length > 1 && (
                            <div className="card">
                                <div className="form-group">
                                    <label>Sélectionner un compte</label>
                                    <select value={selectedRib} onChange={handleAccountChange}>
                                        {accounts.map((account) => (
                                            <option key={account.rib} value={account.rib}>
                                                {account.rib} - {formatAmount(account.amount)}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                        )}

                        {dashboard && (
                            <>
                                <div className="card">
                                    <div
                                        style={{
                                            display: "grid",
                                            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                                            gap: "20px",
                                        }}
                                    >
                                        <div>
                                            <p style={{ color: "#666", marginBottom: "8px" }}>Numéro RIB</p>
                                            <p style={{ fontSize: "18px", fontWeight: "600" }}>{dashboard.rib}</p>
                                        </div>
                                        <div>
                                            <p style={{ color: "#666", marginBottom: "8px" }}>Solde du compte</p>
                                            <p style={{ fontSize: "24px", fontWeight: "700", color: "#667eea" }}>
                                                {formatAmount(dashboard.solde)}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="card">
                                    <h2 style={{ marginBottom: "16px" }}>Dernières opérations</h2>

                                    {dashboard.operations.length === 0 ? (
                                        <p style={{ textAlign: "center", color: "#666", padding: "20px" }}>Aucune opération</p>
                                    ) : (
                                        <>
                                            <table className="table">
                                                <thead>
                                                <tr>
                                                    <th>Date</th>
                                                    <th>Intitulé</th>
                                                    <th>Type</th>
                                                    <th style={{ textAlign: "right" }}>Montant</th>
                                                </tr>
                                                </thead>
                                                <tbody>
                                                {dashboard.operations.map((operation) => (
                                                    <tr key={operation.id}>
                                                        <td>{formatDate(operation.dateOperation)}</td>
                                                        <td>{operation.intitule}</td>
                                                        <td>
                                <span
                                    className={`badge ${operation.type === "CREDIT" ? "badge-success" : "badge-danger"}`}
                                >
                                  {operation.type === "CREDIT" ? "Crédit" : "Débit"}
                                </span>
                                                        </td>
                                                        <td
                                                            style={{
                                                                textAlign: "right",
                                                                color: operation.type === "CREDIT" ? "#28a745" : "#dc3545",
                                                                fontWeight: "600",
                                                            }}
                                                        >
                                                            {operation.type === "CREDIT" ? "+" : "-"}
                                                            {formatAmount(operation.montant)}
                                                        </td>
                                                    </tr>
                                                ))}
                                                </tbody>
                                            </table>

                                            {dashboard.totalPages > 1 && (
                                                <div className="pagination">
                                                    <button
                                                        onClick={() => setCurrentPage((p) => Math.max(0, p - 1))}
                                                        disabled={currentPage === 0}
                                                    >
                                                        Précédent
                                                    </button>
                                                    <span>
                            Page {currentPage + 1} sur {dashboard.totalPages}
                          </span>
                                                    <button
                                                        onClick={() => setCurrentPage((p) => Math.min(dashboard.totalPages - 1, p + 1))}
                                                        disabled={currentPage === dashboard.totalPages - 1}
                                                    >
                                                        Suivant
                                                    </button>
                                                </div>
                                            )}
                                        </>
                                    )}
                                </div>
                            </>
                        )}
                    </>
                )}
            </div>
        </>
    )
}

export default ClientDashboard
