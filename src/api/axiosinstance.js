import axios from "axios";

const axiosInstance=axios.create({
    baseURL:"https://employee-crud-serverside.onrender.com/employees",
    timeout:3000
})
// global error handling protion

axiosInstance.interceptors.response.use(
    (response)=>
    {
        console.log("API received");
        return response
    },(error)=>
    {
        if(error.response)
        {
            const status=error.response.status
            if(status==401)
                {console.log("unauthorized Error");}
            else if(status==404)
            {
                console.log("Api not found");
            }
            else if(status==500)
            {
                console.log("Server Error");
            }
            else
            {
                console.log("Error"+error.message);
                
            }
            return Promise.reject(error)
                
        }
    }
)
export default axiosInstance