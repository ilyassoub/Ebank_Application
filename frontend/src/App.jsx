import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import { AuthProvider } from "./context/AuthContext"
import PrivateRoute from "./components/PrivateRoute"
import Login from "./pages/Login"
import ClientDashboard from "./pages/ClientDashboard"
import AgentDashboard from "./pages/AgentDashboard"
import AddClient from "./pages/AddClient"
import AddAccount from "./pages/AddAccount"
import Transfer from "./pages/Transfer"
import ChangePassword from "./pages/ChangePassword"
import ClientsList from "./pages/ClientsList"
import ClientDetails from "./pages/ClientDetails"
import AccountsManagement from "./pages/AccountsManagement"

function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <Routes>
                    <Route path="/login" element={<Login />} />

                    <Route
                        path="/client"
                        element={
                            <PrivateRoute allowedRoles={["CLIENT"]}>
                                <ClientDashboard />
                            </PrivateRoute>
                        }
                    />

                    <Route
                        path="/client/transfer"
                        element={
                            <PrivateRoute allowedRoles={["CLIENT"]}>
                                <Transfer />
                            </PrivateRoute>
                        }
                    />

                    <Route
                        path="/agent"
                        element={
                            <PrivateRoute allowedRoles={["AGENT_GUICHET"]}>
                                <AgentDashboard />
                            </PrivateRoute>
                        }
                    />

                    <Route
                        path="/agent/add-client"
                        element={
                            <PrivateRoute allowedRoles={["AGENT_GUICHET"]}>
                                <AddClient />
                            </PrivateRoute>
                        }
                    />

                    <Route
                        path="/agent/add-account"
                        element={
                            <PrivateRoute allowedRoles={["AGENT_GUICHET"]}>
                                <AddAccount />
                            </PrivateRoute>
                        }
                    />

                    <Route
                        path="/agent/clients"
                        element={
                            <PrivateRoute allowedRoles={["AGENT_GUICHET"]}>
                                <ClientsList />
                            </PrivateRoute>
                        }
                    />

                    <Route
                        path="/agent/clients/:id"
                        element={
                            <PrivateRoute allowedRoles={["AGENT_GUICHET"]}>
                                <ClientDetails />
                            </PrivateRoute>
                        }
                    />

                    <Route
                        path="/agent/accounts"
                        element={
                            <PrivateRoute allowedRoles={["AGENT_GUICHET"]}>
                                <AccountsManagement />
                            </PrivateRoute>
                        }
                    />

                    <Route
                        path="/change-password"
                        element={
                            <PrivateRoute allowedRoles={["CLIENT", "AGENT_GUICHET"]}>
                                <ChangePassword />
                            </PrivateRoute>
                        }
                    />

                    <Route path="/" element={<Navigate to="/login" replace />} />
                </Routes>
            </AuthProvider>
        </BrowserRouter>
    )
}

export default App
