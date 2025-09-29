import React, { useContext, useState } from 'react'
import {  Container, ListGroup} from 'react-bootstrap'

import './StyleDashboard.css'

import OverviewComponent from '../../Componets/OverviewComponent/OverviewComponent'
import CustomersComponent from '../../Componets/CustomersComponent/CustomersComponent'
import EmailComponent from '../../Componets/EmailComponent/EmailComponent'
import ManagementUser from '../../Componets/ManagementUser/ManagementUser'
import SettingComponent from '../../Componets/SettingComponent/SettingComponent'

export default function Dashboard() {
  const [selected , setSelected] = useState('')


  return (

      <div className='dashboardContainer'>

        <div className='sideBar p-3'>
          <ListGroup className='pt-4' >
            <ListGroup.Item 
              action 
              active={selected === 'overview'}
              onClick={()=> setSelected('overview')}  
            >
              Panoramica
            </ListGroup.Item>

            <ListGroup.Item             
              action 
              active={selected === 'customers'}
              onClick={()=> setSelected('customers')} >
              Clienti
            </ListGroup.Item>
  
            <ListGroup.Item
              action
              //active={selected === 'email'}
              //onClick={()=> setSelected('email')}
              >
              Email
            </ListGroup.Item>

            <ListGroup.Item
              action
              //active={selected === 'setting'}
              //onClick={()=> setSelected('setting')}
              >
              Impostazioni
            </ListGroup.Item>

            <ListGroup.Item
              action
              //active={selected === 'managementUser'}
              //onClick={()=> setSelected('managementUser')}
              >
              Gestione utenti
            </ListGroup.Item>
          </ListGroup>
        </div>

        <div className='mainContent p-4 p-md-5 '>
          <Container fluid='md'  className=' mt-5 ' >
          {selected === '' && <OverviewComponent/>}
          {selected === 'overview' && <OverviewComponent/>}
          {selected === 'customers' && <CustomersComponent/>}
          {selected === 'email' && <EmailComponent/>}
          {selected === 'managementUser' && <ManagementUser/>}
          {selected === 'setting' && <SettingComponent/>}

          </Container>
        </div>

      </div>

  )
}
