import React from 'react'
import { GrUserWorker } from 'react-icons/gr'
import { Link } from 'react-router-dom'

function Header() {
  return (
    <div className='bg-dark text-white p-3 d-flex align-items-center'>
        <Link to={'/'} className='text-white ' style={{textDecoration:'none'}}><GrUserWorker size={24} /><span className='ms-3'>Employee Management System</span></Link>
    </div>
  )
}

export default Header