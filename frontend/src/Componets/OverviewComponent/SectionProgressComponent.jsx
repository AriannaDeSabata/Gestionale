import React from 'react'
import { Col, Row } from 'react-bootstrap'

export default function SectionProgressComponent({pendingProjects, inProgessProjects, completedProjects, archivedProjects}) {


  return (
      <div>
        <h5 className='subTitle'>Dettaglio Avanzamento Progetti</h5>
          <Row className=' pt-2 '>

            <Col xs={6} md={3}>
              <div className='detailsProgress'>
                <h6 className='statusPending fs-3'>In attesa</h6>
                    <ul>
                    {pendingProjects.map((p,i)=>(
                            <li key={i}>{p.nameProject}</li>
                    ))}
                    </ul>
              </div>
            </Col>
            <Col xs={6} md={3}>
              <div className='detailsProgress'>
                <h6 className='statusInProgress fs-3'>In corso</h6>
                    <ul>
                    {inProgessProjects.map((p,i)=>(
                            <li key={i}>{p.nameProject}</li>
                    ))}
                    </ul>
              </div>
            </Col>
            <Col xs={6} md={3}>
              <div className='detailsProgress'>
                <h6 className='statusCompleted fs-3'>Completati</h6>
                    <ul>
                    {completedProjects.map((p,i)=>(
                            <li key={i}>{p.nameProject}</li>
                    ))}
                    </ul>                
              </div>
            </Col>
            <Col xs={6} md={3}>
              <div className='detailsProgress'>
                <h6 className='statusArchived fs-3'>Annullato</h6>
                    <ul>
                    {archivedProjects.map((p,i)=>(
                            <li key={i}>{p.nameProject}</li>
                    ))}
                    </ul>                 
              </div>
            </Col>
          </Row>
      </div>
  )
}
