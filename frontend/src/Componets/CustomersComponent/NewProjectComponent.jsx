import React, { useState } from 'react'
import { Button, Col, Form, Row } from 'react-bootstrap'
import PupopComponent from '../Pupop/PupopComponent'
import api from '../../api'


export default function NewProjectComponent({customerDetails, refreshSelectedCustomer, fetchCustomers, setShowFormNewProj}) {


    const [msg, setMsg] = useState("")

    const [project, setProject] = useState({
        nameProject: "",
        description: "",
        dueDate : "",
        customer: customerDetails._id
    })
    const handleChange = (e)=>{
        setProject({
            ...project,
            [e.target.name] : e.target.value
        })
    }

    const handleSubmit = async (e)=>{
        e.preventDefault()

        try {
            const res = await api.post("/projects", project)
            if(res.status === 200 || res.status ===201){
                console.log(res)
                setMsg("😀 Progetto aggiunto con successo")
                refreshSelectedCustomer()
                fetchCustomers()
                setTimeout(()=>{
                    setMsg("")
                },2000)
            }
        } catch (error) {
                setMsg("😢 Si è verificato un'errore")
                throw error
        }
    }

  return (

    <Form onSubmit={handleSubmit} className='mt-3' >
        <div className='d-flex justify-content-between'>
            <h2>Nuovo progetto</h2>
            <button 
              type='button'
              className='closeWindowProject'
              onClick={()=>{
                setShowFormNewProj(false)
              }}>
            <i className="bi bi-x-lg" ></i></button>
        </div>

      <Row className=" mb-3">
        <Form.Group as={Col} md="12" >

          <Form.Label>Nome Progetto</Form.Label>
          <Form.Control
            required
            name='nameProject'
            value={project.nameProject}
            onChange={handleChange}
            type="text"
          />
        </Form.Group>

        <Form.Group as={Col} md="12" >
            <Form.Label>Descrizione</Form.Label>
                <Form.Control
                    required
                    name='description'
                    value={project.description}
                    onChange={handleChange}
                    as="textarea"
                />
        </Form.Group> 

        <Form.Group as={Col} md="12" >
            <Form.Label>Scadenza</Form.Label>
                <Form.Control
                    required
                    name='dueDate'
                    value={project.dueDate}
                    onChange={handleChange}
                    type="date"
                />
        </Form.Group>  
       
      </Row>
      


      <Button type="submit">Aggiungi</Button>
      {msg && 
        <PupopComponent msg={msg}/>
      }
    </Form>
  )
}
