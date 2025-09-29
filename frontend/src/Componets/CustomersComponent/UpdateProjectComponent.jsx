import React, { useEffect, useState } from 'react'
import { Button, Col, Form, Row } from 'react-bootstrap'
import api from '../../api'
import PupopComponent from '../Pupop/PupopComponent'

export default function UpdateProjectComponent({selectedProject, refreshSelectedCustomer, fetchCustomers, setShowWindow, setTypeWindow, setIsUpdateProject}) {

          const [msg, setMsg] = useState("")
    
          const [project , setProject] = useState({
            nameProject: "",
            description: "",
            dueDate: "",
            status: "",
          })
    
          useEffect(() => {
            if (selectedProject) {
              setProject({
                nameProject: selectedProject.nameProject || '',
                description: selectedProject.description || '',
                dueDate: selectedProject.dueDate?.substring(0, 10)  || '',
                status: selectedProject.status || '',
              })
            }
          }, [selectedProject])
    
      const handleChange = (e)=>{
        setProject({
          ...project,
          [e.target.name] : e.target.value
        })
      }
    
      const handleSubmit = async(e)=>{
        e.preventDefault()
        try {
          const res = await api.put(`/projects/${selectedProject._id}`, project)
          if(res.status === 200 || res.status === 201){
            setMsg("😀 Aggiornamento avvenuto con successo")
            fetchCustomers()
            refreshSelectedCustomer()
            setIsUpdateProject(false)
          }
        } catch (error) {
          setMsg("😢 Si è verificato un'errore")
          throw error
        }
      }
    
      const handleDelete = async(e)=>{
        try {
          const res = await api.delete(`/projects/${selectedProject._id}`)
          if(res.status === 200 || res.status === 201){
            setMsg("😀Eliminazione avvenuta con successo")
            fetchCustomers()
            setTimeout(()=>{
              setShowWindow(false)
              setIsUpdateProject(false)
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
      <h2>Modifica Progetto</h2>
      <Row className="mt-5 mb-3 gap-2">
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
        <Form.Group as={Col} md="12">

          <Form.Label>Stato</Form.Label>
            <Form.Select 
              className='w-50' 
              name='status'
              value={project.status}
              onChange={handleChange}
            >
                      <option>Modifica Stato</option>
                      <option value="In Attesa">In Attesa</option>
                      <option value="In Corso">In Corso</option>
                      <option value="Completato">Completato</option>
                      <option value="Archiviato">Archiviato</option>
            </Form.Select>
        </Form.Group>
      </Row>
      <div className='contBtn'>
          <Button type="submit" >Modifica</Button>
      </div>

      {msg && 
        <PupopComponent msg={msg}/>
      }
    </Form>
    <div className='contDeleteCustomer'>
      <p className='m-0'>Elimina Progetto</p>
      <button onClick={()=>handleDelete()} >Elimina</button>
    </div>
    </>
  )
}
