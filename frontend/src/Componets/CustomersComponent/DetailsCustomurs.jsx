import React, { useState } from 'react'
import { Button, Table } from 'react-bootstrap'
import NewProjectComponent from './NewProjectComponent'

export default function DetailsCustomurs({selectCustomer, setIsUpdateCustomer, refreshSelectedCustomer, fetchCustomers, setIsUpdateProject, setSelectedProject}) {

  const customerDetails = selectCustomer
  const listProjects = selectCustomer.projects
  const [showFormNewProj, setShowFormNewProj] = useState(false)



  return (
    <>
      <h2>Dettagli</h2>
      <div className='tableScroll'>
        <Table striped  hover variant="light" className='mt-4'>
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
            <tr >
              <td>{customerDetails.agency}</td>
              <td>{customerDetails.name} {customerDetails.surname}</td>
              <td>{customerDetails.email}</td>
              <td>{customerDetails.phone}</td>
              <td >
                  <Button variant='warning'className='buttonUpdate' onClick={() => setIsUpdateCustomer(true)}>
                      Modfica
                  </Button>
              </td>
            </tr>
          </tbody>
        </Table>
      </div>


    <div className='d-flex justify-content-between mt-5'>
      <h5>Progetti</h5>
      <Button variant='success'  onClick={()=> setShowFormNewProj(true)}>Nuovo Progetto</Button>
    </div>

      <div className={`form-slide ${showFormNewProj ? 'open' : ''}`}>
          {showFormNewProj && 
              <NewProjectComponent 
                customerDetails={customerDetails}
                refreshSelectedCustomer={refreshSelectedCustomer}
                fetchCustomers={fetchCustomers}
                setShowFormNewProj={setShowFormNewProj}
              />
            
          }
      </div>

      {listProjects.length > 0 ? (
        <div className='tableScroll'>
          <Table className='mt-4'>
            <thead>
              <tr>
                <th>Nome progetto</th>
                <th>Descrizione</th>
                <th>Scadenza</th>
                <th>Stato</th>
                <th>#</th>
              </tr>
            </thead>
            <tbody>
              {listProjects.map((project, i) => (
                <tr key={i}>
                  <td>{project.nameProject}</td>
                  <td>{project.description}</td>
                  <td>{new Date(project.dueDate).toLocaleDateString("it-IT")}</td>
                  <td>{project.status}</td>                
                  <td >
                    <Button variant="info" onClick={()=>{
                      setSelectedProject(project)
                      setIsUpdateProject(true)
                      }}>
                        Modifica
                      </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>

      ) : (
        <p className='mt-3'>Nessun progetto associato a questo cliente.</p>
      )}

    </>
  )
}
