import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';

import {BrowserRouter, Route, Routes} from 'react-router-dom';
import Login from './Pages/LoginPage/Login';
import Dashboard from './Pages/Dashboard/Dashboard';
import ProtectedRoute from './ProtectedRoute/ProtectedRoute';
import AuthProvider from './AuthContext';
import NavBarComponent from './Componets/NavBarComponent';


function App() {


  return (
    <AuthProvider>
      <BrowserRouter>
        <NavBarComponent/>
        <Routes>

          <Route path='/' element={<Login/>} />
          <Route path='/dashboard/*' element={
            <ProtectedRoute>
                <Dashboard/>
            </ProtectedRoute>
          }/>

        </Routes>

      </BrowserRouter>
    </AuthProvider>
  )
}

export default App
