
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'
import EmployeeList from './pages/EmployeeList'
import AddEmployee from './pages/AddEmployee'
import { ToastContainer } from 'react-toastify'

function App() {
 

  return (
    <>
      <Header/>
      <Routes>
        <Route path='/' element={<EmployeeList/>} /> 
        <Route path='/employee' element={<AddEmployee/>} />
        <Route path='/employee/:id' element={<AddEmployee/>} />
      </Routes>
      <Footer/>
      <ToastContainer position='top-center' autoClose={3000} theme='colored'/>
    </>
  )
}

export default App
