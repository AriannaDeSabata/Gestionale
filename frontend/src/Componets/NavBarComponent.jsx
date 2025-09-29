import React, { useContext } from 'react'
import { Button, Navbar } from 'react-bootstrap'
import { AuthContext } from '../AuthContext'
import { useNavigate } from 'react-router-dom'

export default function NavBarComponent() {
        const {logout, isAuthenticated} = useContext(AuthContext)
        const navigate = useNavigate()


        const handleLogout = ()=>{
            logout()
            navigate('/')
        }

  return (
    <div>
        <Navbar expand='lg' className='d-flex justify-content-between p-4 bg-body-tertiary ' >
        <h2>ClientFlow</h2>
        {isAuthenticated && (
                <Button onClick={handleLogout} variant='light'>Logout</Button>
        )

        }


      </Navbar>
    </div>
  )
}
