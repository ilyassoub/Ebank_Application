"use client"

import { useState } from "react"
import { useNavigate } from "react-router-dom"
import Navbar from "../components/Navbar"
import { clientAPI } from "../services/api"

const AddClient = () => {
    const [client, setClient] = useState({
        prenom: "",
        nom: "",
        numId: "",
        dateNaissance: "",
        adresse: "",
        addressPostal: "",
        email: "",
    })
    const [error, setError] = useState("")
    const [success, setSuccess] = useState("")
    const [loading, setLoading] = useState(false)
    const [credentials, setCredentials] = useState(null)
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError("")
        setSuccess("")
        setCredentials(null)
        setLoading(true)

        try {
            const response = await clientAPI.create(client)
            // Assurez-vous que les données sont bien stockées
            console.log("Response from API:", response)
            setCredentials({
                login: response.login || response.data?.login,
                password: response.password || response.data?.password
            })
            setSuccess("Client créé avec succès ! Voici les identifiants de connexion :")
        } catch (err) {
            setError(err.response?.data?.error || "Erreur lors de la création du client")
        } finally {
            setLoading(false)
        }
    }

    const handleChange = (e) => {
        setClient({ ...client, [e.target.name]: e.target.value })
    }

    return (
        <>
            <Navbar />
            <div className="container">
                <div className="card" style={{ maxWidth: "700px", margin: "0 auto" }}>
                    <h2 style={{ marginBottom: "24px" }}>Ajouter un nouveau client</h2>

                    {error && <div className="error-message">{error}</div>}
                    {success && <div className="success-message">{success}</div>}

                    {credentials && (
                        <div
                            style={{
                                background: "#e8f5e9",
                                border: "2px solid #4caf50",
                                borderRadius: "8px",
                                padding: "20px",
                                marginBottom: "20px",
                            }}
                        >
                            <h3 style={{ marginBottom: "12px", color: "#2e7d32" }}>Identifiants générés</h3>
                            <div style={{ display: "grid", gap: "12px" }}>
                                <div>
                                    <strong>Login :</strong>
                                    <div
                                        style={{
                                            background: "white",
                                            padding: "12px",
                                            borderRadius: "4px",
                                            marginTop: "4px",
                                            fontFamily: "monospace",
                                            fontSize: "16px",
                                            color: "#000",
                                            wordBreak: "break-all"
                                        }}
                                    >
                                        {credentials.login || "Non disponible"}
                                    </div>
                                </div>
                                <div>
                                    <strong>Mot de passe :</strong>
                                    <div
                                        style={{
                                            background: "white",
                                            padding: "12px",
                                            borderRadius: "4px",
                                            marginTop: "4px",
                                            fontFamily: "monospace",
                                            fontSize: "16px",
                                            color: "#000",
                                            wordBreak: "break-all"
                                        }}
                                    >
                                        {credentials.password || "Non disponible"}
                                    </div>
                                </div>
                            </div>
                            <p style={{ marginTop: "12px", fontSize: "14px", color: "#666" }}>
                                ⚠️ Notez ces identifiants ! Le client en aura besoin pour se connecter.
                            </p>
                            <button
                                type="button"
                                className="btn btn-primary"
                                style={{ marginTop: "16px" }}
                                onClick={() => navigate("/agent")}
                            >
                                Retour au tableau de bord
                            </button>
                        </div>
                    )}

                    {!credentials && (
                        <form onSubmit={handleSubmit}>
                            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                                <div className="form-group">
                                    <label>Prénom *</label>
                                    <input type="text" name="prenom" value={client.prenom} onChange={handleChange} required />
                                </div>

                                <div className="form-group">
                                    <label>Nom *</label>
                                    <input type="text" name="nom" value={client.nom} onChange={handleChange} required />
                                </div>

                                <div className="form-group">
                                    <label>Numéro d'identité *</label>
                                    <input type="text" name="numId" value={client.numId} onChange={handleChange} required />
                                </div>

                                <div className="form-group">
                                    <label>Date de naissance *</label>
                                    <input
                                        type="date"
                                        name="dateNaissance"
                                        value={client.dateNaissance}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Adresse *</label>
                                <input type="text" name="adresse" value={client.adresse} onChange={handleChange} required />
                            </div>

                            <div className="form-group">
                                <label>Adresse postale *</label>
                                <input type="text" name="addressPostal" value={client.addressPostal} onChange={handleChange} required />
                            </div>

                            <div className="form-group">
                                <label>Email *</label>
                                <input type="email" name="email" value={client.email} onChange={handleChange} required />
                            </div>

                            <div style={{ display: "flex", gap: "12px", marginTop: "24px" }}>
                                <button type="submit" className="btn btn-primary" disabled={loading}>
                                    {loading ? "Création..." : "Créer le client"}
                                </button>
                                <button type="button" className="btn btn-secondary" onClick={() => navigate("/agent")}>
                                    Annuler
                                </button>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </>
    )
}

export default AddClient