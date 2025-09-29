import React, { useEffect, useState } from 'react'
import {Row, Col, Table, Button, Form} from 'react-bootstrap'
import './styleoverview.css'
import api from '../../api'
import ListAllProjects from './ListAllProjects'
import SectionProgressComponent from './SectionProgressComponent'


export default function OverviewComponent() {

    const [listProjects, setListProjects] = useState([])

    const fetchProjects = async() =>{
      try {
        const res = await api.get("/projects")
        setListProjects(res.data)
      } catch (error) {
        console.log(error)
      }
    }

    useEffect(()=>{
        fetchProjects()
    },[])

    const pendingProjects = listProjects.filter(p =>
      p.status === "In Attesa"
    )
    const inProgessProjects = listProjects.filter(p =>
      p.status === "In Corso"
    )
    const completedProjects = listProjects.filter(p =>
      p.status === "Completato"
    )
    const archivedProjects = listProjects.filter(p =>
      p.status === "Archiviato"
    )
    

  return (
    <>
      <h1>Panoramica</h1>
      <div>
        <h5 className='subTitle'>Riepilogo Avanzamento Progetti</h5>
          <Row className='pipelite pt-2 '>

            <Col xs={6} md={3}>
              <div className='pending'>
                <h6>In attesa</h6>
                  <span>{pendingProjects.length}</span>
              </div>
            </Col>
            <Col xs={6} md={3}>
              <div className='inProgress'>
                <h6>In corso</h6>
                  <span>{inProgessProjects.length}</span>
              </div>
            </Col>
            <Col xs={6} md={3}>
              <div className='completed'>
                <h6>Completati</h6>
                <span>{completedProjects.length}</span>
              </div>
            </Col>
            <Col xs={6} md={3}>
              <div className='archived'>
                <h6>Archiviati</h6>
                 <span>{archivedProjects.length}</span>
              </div>
            </Col>
          </Row>
      </div>

      <SectionProgressComponent 
        pendingProjects={pendingProjects} 
        inProgessProjects={inProgessProjects} 
        completedProjects={completedProjects} 
        archivedProjects={archivedProjects}
      />

      <ListAllProjects listProjects={listProjects} fetchProjects={fetchProjects}/>

    </>
  )
}
