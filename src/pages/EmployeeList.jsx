import React, { useEffect, useMemo, useState } from 'react'
import { FaEdit, FaSearch, FaTrash } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import { deleteEmployeeApi, getAllemployeeApi } from '../services/allAPI'

function EmployeeList() {
    const [allEmployee,setAllEmployee]=useState([])
    const [dummyEmployee,setDummyEmployee]=useState([])
    const [searchKey,setSearchKey]=useState("")

    console.log(allEmployee);
    

    const getAllEmployee=async()=>
    {
        const response=await getAllemployeeApi()
        if(response.status==200)
        {
            setAllEmployee(response.data)
            setDummyEmployee(response.data)
        }
    }

    useEffect(()=>{
        getAllEmployee()
    },[])

    const searchFunction=useMemo(()=>
    {
        setAllEmployee(dummyEmployee?.filter((employee)=>[employee.name,employee.   email,employee.department,employee.designation].some(field=>field.toLowerCase().includes(searchKey.toLowerCase()))))
    },[searchKey])


// delete employee
const deleteemployee=async(id)=>
{
     if(confirm("Are you sure?"))
     {
        const response=await deleteEmployeeApi(id)
        if(response.status==200)
        {
            getAllEmployee()
        }
     }
}


  return (
    <div className='container my-5'>
        <div className='d-flex justify-content-between align-items-center'>
            <h1 className=' fw-bold'>All Employee Details</h1>
            <Link to={'/employee'} className='btn btn-primary'>+Add Employee Details</Link>
        </div>
        <div className='d-flex justify-content-center'>
            <input onChange={e=>setSearchKey(e.target.value)} type="text" placeholder='search employee' className='form-control w-75' />
            <FaSearch style={{margin:'10px'}} />
        </div>
        <table className='table my-4 py-3 table-hover table-striped'>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Employee Name</th>
                    <th>Email</th>
                    <th>Department</th>
                    <th>Designation</th>
                    <th>Salary</th>
                    <th>...</th>
                    
                </tr>
            </thead>
            <tbody>
                {
                    allEmployee?.length>0?allEmployee.map(employee=>(
                        <tr>
                    <td>{employee.id}</td>
                    <td>{employee.name}</td>
                    <td>{employee.email}</td>
                    <td>{employee.department}</td>
                    <td>{employee.designation}</td>
                    <td>{employee.salary}</td>
                    <td>
                        <div className='d-flex gap-2'>
                            <Link to={`/employee/${employee?.id}`} className='btn btn-primary'><FaEdit/> Edit</Link>
                            <button onClick={()=>deleteemployee(employee?.id)} className='btn btn-danger ps-4'><FaTrash/>Delete</button>
                        </div>
                    </td>
                </tr>
                    ))
                    :
                    <tr className='text-center'> Result is not found</tr>
                }
            </tbody>
        </table>
        
    </div>
  )
}

export default EmployeeList