import React, { useContext } from 'react'
import { Navigate } from 'react-router-dom'
import { AuthContext } from '../AuthContext'
import { Spinner } from 'react-bootstrap'

export default function ProtectedRoute({ children }) {

  const { isAuthenticated, loading } = useContext(AuthContext) // verifica se sei loggato
  
 if (loading) {
  return (
        <div className='spinner'>
            <Spinner animation="border" > </Spinner>
        </div>
  )
}

  // Se NON sei autenticato, torna alla pagina di login
  if (!isAuthenticated) {
    return <Navigate to="/" replace />
  }

  return children
}