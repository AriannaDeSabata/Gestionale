import React, { useEffect, useState } from 'react'
import { Button, Col, Form, Row } from 'react-bootstrap'
import PupopComponent from '../Pupop/PupopComponent'
import api from '../../api'


export default function UpdateCustomersForm({fetchCustomers,
selectCustomer, setShowWindow}) {

      const [msg, setMsg] = useState("")

      const [customer , setCustomer] = useState({
        name: "",
        surname: "",
        email: "",
        agency: "",
        phone: "",
      })

      useEffect(() => {
        if (selectCustomer) {
          setCustomer({
            name: selectCustomer.name || '',
            surname: selectCustomer.surname || '',
            email: selectCustomer.email || '',
            agency: selectCustomer.agency || '',
            phone: selectCustomer.phone || '',
          })
        }
      }, [selectCustomer])

  const handleChange = (e)=>{
    setCustomer({
      ...customer,
      [e.target.name] : e.target.value
    })
  }

  const handleSubmit = async(e)=>{
    e.preventDefault()
    try {
      const res = await api.put(`/customers/${selectCustomer._id}`, customer)
      if(res.status === 200 || res.status === 201){
        setMsg("😀 Aggiornamento avvenuto con successo")
        fetchCustomers()
      }
    } catch (error) {
      setMsg("😢 Si è verificato un'errore")
      throw error
    }
  }

  const handleDelete = async(e)=>{
    try {
      const res = await api.delete(`/customers/${selectCustomer._id}`)
      if(res.status === 200 || res.status === 201){
        setMsg("😀Eliminazione avvenuta con successo")
        fetchCustomers()
        setTimeout(()=>{
          setShowWindow(false)
        }, 2000)
      }
    } catch (error) {
          setMsg("😢 Si è verificato un'errore")
          throw error
    }
  }

  return (
    <>
    <Form onSubmit={handleSubmit} >
      <h2>Modifica</h2>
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
      <div className="contBtn">
          <Button type="submit" >Modifica</Button>
      </div>

      {msg && 
        <PupopComponent msg={msg}/>
      }
    </Form>
    <div className='contDeleteCustomer'>
      <p className='m-0'>Elimina cliente</p>
      <button onClick={()=>handleDelete()} >Elimina</button>
    </div>
    </>
  )
}
