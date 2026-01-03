"use client"

import Navbar from "../components/Navbar"

const AgentDashboard = () => {
    return (
        <>
            <Navbar />
            <div className="container">
                <h1 style={{ marginBottom: "24px", color: "white" }}>Espace Agent de Guichet</h1>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "20px" }}>
                    <div
                        className="card"
                        style={{ cursor: "pointer" }}
                        onClick={() => (window.location.href = "/agent/add-client")}
                    >
                        <div style={{ textAlign: "center", padding: "20px" }}>
                            <div
                                style={{
                                    width: "80px",
                                    height: "80px",
                                    background: "#667eea",
                                    borderRadius: "50%",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    margin: "0 auto 16px",
                                    fontSize: "32px",
                                    color: "white",
                                }}
                            >
                                👤
                            </div>
                            <h3 style={{ marginBottom: "8px" }}>Ajouter un nouveau client</h3>
                            <p style={{ color: "#666", fontSize: "14px" }}>
                                Créer un compte client avec ses informations personnelles
                            </p>
                        </div>
                    </div>

                    <div
                        className="card"
                        style={{ cursor: "pointer" }}
                        onClick={() => (window.location.href = "/agent/add-account")}
                    >
                        <div style={{ textAlign: "center", padding: "20px" }}>
                            <div
                                style={{
                                    width: "80px",
                                    height: "80px",
                                    background: "#764ba2",
                                    borderRadius: "50%",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    margin: "0 auto 16px",
                                    fontSize: "32px",
                                    color: "white",
                                }}
                            >
                                🏦
                            </div>
                            <h3 style={{ marginBottom: "8px" }}>Nouveau compte bancaire</h3>
                            <p style={{ color: "#666", fontSize: "14px" }}>
                                Créer un nouveau compte bancaire pour un client existant
                            </p>
                        </div>
                    </div>

                    <div className="card" style={{ cursor: "pointer" }} onClick={() => (window.location.href = "/agent/clients")}>
                        <div style={{ textAlign: "center", padding: "20px" }}>
                            <div
                                style={{
                                    width: "80px",
                                    height: "80px",
                                    background: "#f857a6",
                                    borderRadius: "50%",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    margin: "0 auto 16px",
                                    fontSize: "32px",
                                    color: "white",
                                }}
                            >
                                📋
                            </div>
                            <h3 style={{ marginBottom: "8px" }}>Consulter les clients</h3>
                            <p style={{ color: "#666", fontSize: "14px" }}>Voir la liste de tous les clients et leurs comptes</p>
                        </div>
                    </div>

                    <div
                        className="card"
                        style={{ cursor: "pointer" }}
                        onClick={() => (window.location.href = "/agent/accounts")}
                    >
                        <div style={{ textAlign: "center", padding: "20px" }}>
                            <div
                                style={{
                                    width: "80px",
                                    height: "80px",
                                    background: "#667eea",
                                    borderRadius: "50%",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    margin: "0 auto 16px",
                                    fontSize: "32px",
                                    color: "white",
                                }}
                            >
                                💳
                            </div>
                            <h3 style={{ marginBottom: "8px" }}>Gérer les comptes</h3>
                            <p style={{ color: "#666", fontSize: "14px" }}>Bloquer ou clôturer des comptes bancaires</p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default AgentDashboard
