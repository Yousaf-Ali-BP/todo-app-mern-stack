import {useState, useEffect, useContext, createContext} from 'react'
import axiosClient from "../api/axiosClient.js";

const AuthContext = createContext()

export function AuthProvider({children}) {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    const refreshUser = async () => {
        setLoading(true)
        try {
            const res = await axiosClient.get('/auth/status')
            setUser(res.data.user)
        } catch (err) {
            setUser(null)
            setError(err)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        refreshUser()
    }, [])

    const logout = async () => {
        try {
            await axiosClient.post('/auth/logout')
            setUser(null)
        } catch (err) {
            console.log('Logout failed', err)
        }
    }

    return (
        <AuthContext.Provider value={{user, loading, error, refreshUser, logout}}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    return useContext(AuthContext);
}
