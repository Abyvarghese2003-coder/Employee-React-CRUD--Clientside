import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { addemployeeAPI, editemployeeAPI, viewemployeeAPI } from '../services/allAPI'
import { toast } from 'react-toastify'

function AddEmployee() {
    const {id}=useParams()
    const navigate=useNavigate()
    const [employeeDetails,setEmployeeDetails]=useState({
        name:"",email:"",department:"",designation:"",salary:""
    })

    const getInfo=async()=>
    {
        const response=await viewemployeeAPI(id)
        if(response.status==200)
        {
            setEmployeeDetails(response.data)
            
        }
    }
    useEffect(()=>{
        id && getInfo()
    },[])

    const handleCancel=()=>
     {
        setEmployeeDetails({
            name:"",email:"",department:"",designation:"",salary:"" 
        })
     }

     const handleAdd=async(e)=>
     {
        e.preventDefault()
        const {name,email,department,designation,salary}=employeeDetails
        if(name && email && department && designation && salary)
        {
            const response=await addemployeeAPI(employeeDetails)
            if(response.status==201)
            {
                toast.success("Employee Added")
                setTimeout(()=>{
                    navigate('/')
                },2500)
            }
        }else{
            toast.info("fill in the form")
        }
     }

        const handleEdit=async(e)=>
     {
        e.preventDefault()
        const {name,email,department,designation,salary}=employeeDetails
        if(name && email && department && designation && salary)
        {
            const response=await editemployeeAPI(id,employeeDetails)
            if(response.status==200)
            {
                toast.success("Employee Added")
                setTimeout(()=>{
                    navigate('/')
                },2500)
            }
        }else{
            toast.info("fill in the form")
        }
     }

  return (
    <div className='container align-items-center my-5'>
        <h1 className='text-center'>{id?"Edit Employee Details":"Add Employee Details"}</h1>
        <form className='w-50 mx-auto form-control border rounded shadow p-5 my-5'>
            <div className='mb-3'>
                <input value={employeeDetails.name} onChange={e=>setEmployeeDetails({...employeeDetails,name:e.target.value})} type="text" placeholder='name' className='form-control' required />
            </div>
            <div className='mb-3'>
                <input value={employeeDetails.email} onChange={e=>setEmployeeDetails({...employeeDetails,email:e.target.value})} type="email" placeholder='Email' className='form-control' required />
            </div>
            <div className='mb-3'>
                <input value={employeeDetails.department} onChange={e=>setEmployeeDetails({...employeeDetails,department:e.target.value})} type="text" placeholder='department' className='form-control' required />
            </div>
            <div className='mb-3'>
                <input value={employeeDetails.designation} onChange={e=>setEmployeeDetails({...employeeDetails,designation:e.target.value})} type="text" placeholder='designation' className='form-control'  required/>
            </div>
            <div className='mb-3'>
                <input value={employeeDetails.salary} onChange={e=>setEmployeeDetails({...employeeDetails,salary:e.target.value})} type="text" placeholder='salary' className='form-control' required />
            </div>
            <div className='d-flex gap-3'>
                {
                    id?
                    <button onClick={handleEdit} type='submit' className='btn btn-warning'>Update  Details</button>
                    :
                    <button onClick={handleAdd} type='submit' className='btn btn-success'>Save  Details</button>
                }
                <button onClick={handleCancel} type='button' className='btn btn-danger'>Cancel</button>

            </div>
        </form>
    </div>
  )
}

export default AddEmployee