"use client"

import { useState } from "react"
import { useNavigate } from "react-router-dom"
import Navbar from "../components/Navbar"
import { accountAPI } from "../services/api"

const AddAccount = () => {
    const [account, setAccount] = useState({
        rib: "",
        numId: "",
    })
    const [error, setError] = useState("")
    const [success, setSuccess] = useState("")
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError("")
        setSuccess("")

        if (account.rib.length !== 24) {
            setError("Le RIB doit contenir exactement 24 chiffres")
            return
        }

        setLoading(true)

        try {
            await accountAPI.create(account)
            setSuccess("Compte bancaire créé avec succès")
            setTimeout(() => {
                navigate("/agent")
            }, 2000)
        } catch (err) {
            setError(err.response?.data?.error || "Erreur lors de la création du compte")
        } finally {
            setLoading(false)
        }
    }

    const handleChange = (e) => {
        setAccount({ ...account, [e.target.name]: e.target.value })
    }

    return (
        <>
            <Navbar />
            <div className="container">
                <div className="card" style={{ maxWidth: "600px", margin: "0 auto" }}>
                    <h2 style={{ marginBottom: "24px" }}>Nouveau compte bancaire</h2>

                    {error && <div className="error-message">{error}</div>}
                    {success && <div className="success-message">{success}</div>}

                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label>Numéro d'identité du client *</label>
                            <input
                                type="text"
                                name="numId"
                                value={account.numId}
                                onChange={handleChange}
                                placeholder="Entrez le numéro d'identité du client"
                                required
                            />
                            <small style={{ color: "#666", fontSize: "12px" }}>Le client doit déjà exister dans le système</small>
                        </div>

                        <div className="form-group">
                            <label>RIB *</label>
                            <input
                                type="text"
                                name="rib"
                                value={account.rib}
                                onChange={handleChange}
                                placeholder="Entrez le RIB (24 chiffres)"
                                pattern="\d{24}"
                                maxLength="24"
                                required
                            />
                            <small style={{ color: "#666", fontSize: "12px" }}>Le RIB doit contenir exactement 24 chiffres</small>
                        </div>

                        <div style={{ display: "flex", gap: "12px", marginTop: "24px" }}>
                            <button type="submit" className="btn btn-primary" disabled={loading}>
                                {loading ? "Création..." : "Créer le compte"}
                            </button>
                            <button type="button" className="btn btn-secondary" onClick={() => navigate("/agent")}>
                                Annuler
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    )
}

export default AddAccount
