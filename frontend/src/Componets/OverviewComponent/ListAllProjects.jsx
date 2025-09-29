import React, { useState } from 'react'
import { Form, Table } from 'react-bootstrap'

export default function ListAllProjects({listProjects, fetchProjects}) {    

    const [searchValue, setSearchValue] =useState("")

    const handleChange =(e)=>{
        setSearchValue(e.target.value)
    }

    const filteredProjects = listProjects.filter( project =>
        project.nameProject.toLowerCase().includes(searchValue.toLocaleLowerCase()) || 
        project.customer.agency.toLocaleLowerCase().includes(searchValue.toLocaleLowerCase())
    )
    const getStatusClass = (status) => {
      switch (status) {
        case 'In Attesa': return 'statusPending';
        case 'In Corso': return 'statusInProgress';
        case 'Completato': return 'statusCompleted';
        case 'Archiviato': return 'statusArchived';
        default: return '';
      }
    }


  return (

      <div className=' mt-4'>
        <div className='contInputSearch subTitle'>
             <h5 >Tutti i progetti</h5>
            <Form className='formSearch'>
                <Form.Control type='search' placeholder="Cerca Progetto" onChange={handleChange} />
            </Form>
        </div>
        <div className='tableScroll'>
          <Table className='mt-4 overviewProjects '>
            <thead>
              <tr>
                <th>Nome progetto</th>
                <th>Azienda</th>
                <th>Descrizione</th>
                <th>Scadenza</th>
                <th>Stato</th>

              </tr>
            </thead>
            <tbody>
              {filteredProjects.map((project, i) => (
                <tr key={i}>
                  <td className='colNameProject'>{project.nameProject}</td>
                  <td>{project.customer.agency}</td>
                  <td>{project.description}</td>
                  <td>{new Date(project.dueDate).toLocaleDateString("it-IT")}</td>

                  <td >
                    <span className={`st ${getStatusClass(project.status)}`}>
                      {project.status}
                    </span>
                  </td>                
                </tr>
              ))}
            </tbody>
          </Table> 
          </div>  
      </div>

  )
}
