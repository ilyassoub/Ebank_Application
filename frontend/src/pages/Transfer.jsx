"use client"

import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import Navbar from "../components/Navbar"
import { accountAPI, transferAPI } from "../services/api"

const Transfer = () => {
    const [accounts, setAccounts] = useState([])
    const [transfer, setTransfer] = useState({
        ribSource: "",
        ribDestination: "",
        montant: "",
        motif: "",
    })
    const [error, setError] = useState("")
    const [success, setSuccess] = useState("")
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()

    useEffect(() => {
        loadAccounts()
    }, [])

    const loadAccounts = async () => {
        console.log("[v0] Loading accounts for transfer...")
        try {
            const response = await accountAPI.getMyAccounts()
            console.log("[v0] Accounts loaded for transfer:", response.data)
            setAccounts(response.data)
            if (response.data.length > 0) {
                setTransfer((prev) => ({ ...prev, ribSource: response.data[0].rib }))
            }
        } catch (err) {
            console.error("[v0] Error loading accounts for transfer:", err)
            setError("Erreur lors du chargement des comptes")
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError("")
        setSuccess("")

        if (transfer.ribSource === transfer.ribDestination) {
            setError("Le compte source et destination ne peuvent pas être identiques")
            return
        }

        if (Number.parseFloat(transfer.montant) <= 0) {
            setError("Le montant doit être supérieur à 0")
            return
        }

        setLoading(true)
        console.log("[v0] Executing transfer:", transfer)

        try {
            await transferAPI.execute(transfer)
            console.log("[v0] Transfer successful")
            setSuccess("Virement effectué avec succès")
            setTimeout(() => {
                navigate("/client")
            }, 2000)
        } catch (err) {
            console.error("[v0] Transfer error:", err)
            setError(err.response?.data?.error || "Erreur lors du virement")
        } finally {
            setLoading(false)
        }
    }

    return (
        <>
            <Navbar />
            <div className="container">
                <div className="card" style={{ maxWidth: "600px", margin: "0 auto" }}>
                    <h2 style={{ marginBottom: "24px" }}>Nouveau virement</h2>

                    {error && <div className="error-message">{error}</div>}
                    {success && <div className="success-message">{success}</div>}

                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label>Compte source (RIB)</label>
                            {accounts.length > 1 ? (
                                <select
                                    value={transfer.ribSource}
                                    onChange={(e) => setTransfer({ ...transfer, ribSource: e.target.value })}
                                    required
                                >
                                    {accounts.map((account) => (
                                        <option key={account.rib} value={account.rib}>
                                            {account.rib} - Solde:{" "}
                                            {new Intl.NumberFormat("fr-MA", { style: "currency", currency: "MAD" }).format(account.amount)}
                                        </option>
                                    ))}
                                </select>
                            ) : (
                                <input type="text" value={transfer.ribSource} disabled style={{ background: "#f5f5f5" }} />
                            )}
                        </div>

                        <div className="form-group">
                            <label>RIB destinataire</label>
                            <input
                                type="text"
                                value={transfer.ribDestination}
                                onChange={(e) => setTransfer({ ...transfer, ribDestination: e.target.value })}
                                placeholder="Entrez le RIB du destinataire (24 chiffres)"
                                pattern="\d{24}"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Montant (MAD)</label>
                            <input
                                type="number"
                                step="0.01"
                                min="0.01"
                                value={transfer.montant}
                                onChange={(e) => setTransfer({ ...transfer, montant: e.target.value })}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Motif</label>
                            <input
                                type="text"
                                value={transfer.motif}
                                onChange={(e) => setTransfer({ ...transfer, motif: e.target.value })}
                                placeholder="Entrez le motif du virement"
                                required
                            />
                        </div>

                        <div style={{ display: "flex", gap: "12px", marginTop: "24px" }}>
                            <button type="submit" className="btn btn-primary" disabled={loading}>
                                {loading ? "Traitement..." : "Valider le virement"}
                            </button>
                            <button type="button" className="btn btn-secondary" onClick={() => navigate("/client")}>
                                Annuler
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    )
}

export default Transfer
