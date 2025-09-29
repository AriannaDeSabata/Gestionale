import React, { useState } from 'react'
import { Button, Col, Form, Row} from 'react-bootstrap'
import api from '../../api'
import PupopComponent from '../Pupop/PupopComponent'

export default function AddCustomersForm({fetchCustomers, setShowWindow}) {
  

    const [msg, setMsg] = useState("")
    const [customer , setCustomer] = useState({
      name: "",
      surname: "",
      email: "",
      agency: "",
      phone: "",
    })

    const handleChange = (e)=>{
      setCustomer({
        ...customer,
        [e.target.name] : e.target.value
      })
    }

    const handleSubmit = async(e)=> {
      e.preventDefault()

      try {
         const res = await api.post("/customers", customer)
          if(res.status === 200 || res.status === 201){
              setCustomer({
                name: "",
                surname: "",
                email: "",
                agency: "",
                phone: "",
              })    
              setMsg("😀 Cliente aggiunto con successo")
              setTimeout(()=>{
                setShowWindow(false)
              }, 3000)
              fetchCustomers() 
          }

      } catch (error) {
        setMsg("😢 Si è verificato un'errore")
        throw error
      }

    }

  return (
    <Form onSubmit={handleSubmit} >
      <h2>Nuovo cliente</h2>
      <Row className="mt-5 mb-3">
        <Form.Group as={Col} md="6" >

          <Form.Label>Nome</Form.Label>
          <Form.Control
            required
            name='name'
            value={customer.name}
            onChange={handleChange}
            type="text"
          />
        </Form.Group>

        <Form.Group as={Col} md="6" >
          <Form.Label>Cognome</Form.Label>
          <Form.Control
            required
            name='surname'
            value={customer.surname}
            onChange={handleChange}
            type="text"
          />
        </Form.Group>
      </Row>
      <Row className="mb-3">
        <Form.Group as={Col} md="6" >
          <Form.Label>Azienda</Form.Label>
          <Form.Control
            required
            name='agency'
            value={customer.agency}
            onChange={handleChange}
            type="text"
          />
        </Form.Group>

        <Form.Group as={Col} md="6" >
          <Form.Label>Numero di telefono</Form.Label>
          <Form.Control
            required
            name='phone'
            value={customer.phone}
            onChange={handleChange}
            type="text"
          />
        </Form.Group>
      </Row>
      <Form.Group as={Col} md="6" className='mb-3' >
          <Form.Label>Email</Form.Label>
          <Form.Control
            required
            name='email'
            value={customer.email}
            onChange={handleChange}
            type="email"
          />
      </Form.Group>
      <div className='contBtn'>
          <Button type="submit">Aggiungi</Button>
      </div>

      {msg && 
        <PupopComponent msg={msg}/>
      }
    </Form>
  )
}
