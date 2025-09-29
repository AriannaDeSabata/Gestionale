import { createContext, useEffect, useState } from "react";


//creazione contesto per l'autenticazione
export const AuthContext = createContext()

export default function AuthProvider({children}){
    const [isAuthenticated, setIsAuthenticated] = useState(null)
    const [loading, setLoading] = useState(true)


    //controllo se c'è un login salvato nel localstorage
    useEffect(()=>{
        setTimeout(()=>{
            const storedAuth = localStorage.getItem("isAuthenticated") === "true"
            setIsAuthenticated(storedAuth)
            setLoading(false)
        },800)

        
    },[])

    const login = ()=>{
        localStorage.setItem("isAuthenticated", "true")
        setIsAuthenticated(true)
    }

    const logout =()=>{
        localStorage.removeItem("isAuthenticated")
        setIsAuthenticated(false)

    }


    return (
        <AuthContext.Provider value={{isAuthenticated, login, logout, loading}}>
             {children}
        </AuthContext.Provider>
    )
}