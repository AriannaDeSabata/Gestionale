import React, { useContext, useEffect, useState } from 'react'
import { Button, Container, Form, Spinner } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../../AuthContext'
import './styleLoginPage.css'

export default function Login() {

    const {login, isAuthenticated, loading}= useContext(AuthContext)
    const [error , setError] = useState("")
    const correctUsername = import.meta.env.VITE_USERNAME_LOGIN
    const correctPassword = import.meta.env.VITE_PASSWORD_LOGIN


    const [user, setUser] = useState({
        username: '',
        password:''
    })
    const navigate = useNavigate()

    const handleChange = (e)=>{
        setUser({
            ...user,
            [e.target.name] : e.target.value
        })
    }

    //verifico che l'username e la pasword corrispondano alle credenziali
    const handleSubmit = async (e)=>{
        e.preventDefault()

        if(user.username === correctUsername && user.password === correctPassword){
            login()
            navigate("/dashboard")

        }else if(!user.username || !user.password){
            setError("Compila tutti i campi")

        }else if(user.username != correctUsername || user.password != correctPassword){
            setError("L'email o la password sono erratti")

        }else{
            setError("Qualcosa è andato storto")
        }
    }


    useEffect(() => {
        if (!loading && isAuthenticated) {
        navigate("/dashboard")
        }
    }, [isAuthenticated, loading, navigate])

    if (loading || isAuthenticated === null) {
        return (
        <div className='spinner'>
            <Spinner animation="border"></Spinner>
        </div>
        )
    }

  return (
    <>
       {!loading &&
         <Container fluid={"md"} className='mt-10 contLogin'>
            <h1>Login</h1>
            <Form onSubmit={handleSubmit}className='formLogin'>
                <Form.Group>

                    <Form.Control type='text' name='username' placeholder='Username' onChange={handleChange} value={user.username}/>
                </Form.Group>
                <Form.Group>
                    <Form.Control type='password' name='password' placeholder='Password' onChange={handleChange} value={user.password}/>
                </Form.Group>


                <Button type='submit' variant='warning'>Login</Button>
                {error && <p style={{ color: 'blue' }}>{error}</p>}
            </Form>
        </Container>}
    </>

  )
}
