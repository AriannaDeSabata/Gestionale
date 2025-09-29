import React, { useEffect, useState } from 'react'
import {Button, Container, Form, Table} from 'react-bootstrap'
import api from '../../api.js'
import './styleCustomers.css'
import AddCustomersForm from './AddCustomersForm.jsx'
import DetailsCustomurs from './DetailsCustomurs.jsx'
import UpdateCustomersForm from './UpdateCustomersForm.jsx'
import UpdateProjectComponent from './UpdateProjectComponent.jsx'

export default function CustomersComponent() {

  const [listCustomers, setListCustomers] = useState([])
  const [showWindow, setShowWindow] = useState(false)
  const [typeWindow, setTypeWindow] = useState('')
  const [selectCustomer , setSelectCustomer] = useState({})
  const [isUpdateCustomer, setIsUpdateCustomer] = useState(false)
  const [selectedProject, setSelectedProject] = useState({})
  const [isUpdateProject, setIsUpdateProject] = useState(false)
  const [searchCustomer, setSearchCustomer] = useState("")


  const fetchCustomers = async()=>{
    try {
     const res= await api.get('/customers')

      setListCustomers(res.data)
    } catch (error) {
      console.log(error)
    }
  }
  useEffect(()=>{
    fetchCustomers()
  },[])

    const refreshSelectedCustomer = async () => {
    try {
      const res = await api.get(`/customers/${selectCustomer._id}`)
      setSelectCustomer(res.data)

    } catch (error) {
      console.log("Errore nel refresh del cliente:", error)
    }
  }

  const handleChange = (e)=>{
    setSearchCustomer(e.target.value)
  }

  const filteredCustomers = listCustomers.filter( customer =>
    customer.name.toLowerCase().includes(searchCustomer.toLocaleLowerCase()) ||
    customer.agency.toLocaleLowerCase().includes(searchCustomer.toLocaleLowerCase())
  )

  const handleGoBack = (e)=>{
    e.preventDefault()
    console.log("ok")
  }



  return (
    <>
    <div className='headerCustomers'>
      <h1>Clienti</h1>
      <Button  type='button' variant='success' className='addCustomers' onClick={()=>{
        setShowWindow(true)
        setTypeWindow("add")
        }}>
          Aggiungi
          </Button>
    </div>

    <Form className='mt-3'>
        <Form.Control type='search' placeholder="Cerca Cliente" onChange={handleChange}  />
    </Form>

    <div className='tableScroll'>
      <Table striped bordered hover variant="light" className='mt-4 '>
          <thead>
            <tr>
              <th>Azienda</th>
              <th>Nominativo</th>
              <th>Email</th>
              <th>Numero di telefono</th>
              <th >#</th>
            </tr>
          </thead>
          <tbody>

          {filteredCustomers.map((u, i) =>(
            <tr key={i}>
              <td>{u.agency}</td>
              <td>{u.name} {u.surname}</td>
              <td>{u.email}</td>
              <td>{u.phone}</td>
              <td className='d-flex justify-content-center'>
                <button className='info' onClick={()=>{
                  setShowWindow(true)
                  setTypeWindow("details")
                  setSelectCustomer(u)
                  }}>
                  Dettagli
                </button>

              </td>
            </tr>
          ))}
          </tbody>
      </Table>
    </div>

      {showWindow && (
        <div className='window '>
          <div className='contBtnWindow p-5 pb-0'>
            {(isUpdateProject || isUpdateCustomer) ? (
              <button type='button' className='arrow btnWindow' onClick={()=>{ 
                setIsUpdateProject(false)
                setIsUpdateCustomer(false)
                }}>
                <i className="bi bi-arrow-left"></i>
              </button>) : (
                <div style={{width : "40px"}}></div>
              )
            }
            <button 
                type='button'
                className='closeWindow btnWindow'
                onClick={()=>{
                  setShowWindow(false)
                  setIsUpdateCustomer(false)
                  setIsUpdateProject(false)
                }}>
              <i className="bi bi-x-lg" ></i></button>
            </div>

          <Container className='p-5 pt-3 ' >
               {typeWindow === "add" && <AddCustomersForm fetchCustomers={fetchCustomers} setShowWindow={setShowWindow}/>}

               {typeWindow === "details" && !isUpdateCustomer && !isUpdateProject && (
                <DetailsCustomurs 
                  selectCustomer={selectCustomer} 
                  setIsUpdateCustomer={setIsUpdateCustomer} 
                  refreshSelectedCustomer={refreshSelectedCustomer}
                  fetchCustomers={fetchCustomers}
                  setSelectedProject={setSelectedProject}
                  setIsUpdateProject={setIsUpdateProject}
                />
              )}

               {typeWindow === "details" && isUpdateCustomer && (
                  <UpdateCustomersForm 
                    setShowWindow={setShowWindow}
                    fetchCustomers={fetchCustomers}
                    selectCustomer={selectCustomer} 
                  />)}

                {typeWindow === "details" && isUpdateProject && (
                  <UpdateProjectComponent 
                    selectedProject={selectedProject}
                    setShowWindow={setShowWindow}
                    refreshSelectedCustomer={refreshSelectedCustomer}
                    fetchCustomers={fetchCustomers}
                    setTypeWindow={setTypeWindow}
                    setIsUpdateProject={setIsUpdateProject}
                  />
                )

                }
                 
          </Container>

        </div>
      )}
    </>

  )
}
