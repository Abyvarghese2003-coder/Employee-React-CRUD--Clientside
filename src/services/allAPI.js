import axiosService from "../api/axiosService";
// getting employee details from employee json file
export const getAllemployeeApi=async()=>
{
    return await axiosService("GET",'/employees',{})
}
// delete employee detail using id
export const deleteEmployeeApi=async(id)=>
{
    return await axiosService("DELETE",`/employees/${id}`,{})
}
// add employee details to json file
export const addemployeeAPI=async(employeeDetails)=>
{
    return await axiosService("POST",'/employees',employeeDetails)
}
// view employee details in json file
export const viewemployeeAPI=async(id)=>
{
    return await axiosService("GET",`/employees/${id}`,{})
}
// EDit employee details in json file
export const editemployeeAPI=async(id,employeeDetails)=>
{
    return await axiosService("PUT",`/employees/${id}`,employeeDetails)
}