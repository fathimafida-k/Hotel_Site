import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { loginAPI } from './AllApi';
import { toast } from 'react-toastify';

function Login() {
    const [adminData , setAdminData] = useState({email:"",password:""})
    console.log(adminData);
  const navigate = useNavigate()
    const handleLogin=async()=>{
        const {email,password} = adminData
        if(email&&password){
            try{
          const result = await loginAPI(adminData)
          console.log("admin login",result);
          if(result.status==200){

                    sessionStorage.setItem("user",JSON.stringify(result.data.user))
           sessionStorage.setItem("token",result.data.token)
             navigate('/admin')
          }
          else{
            toast.error(result.response.data)
          }
          
            }
            catch(err){
                console.log(err);
                
            }
        }
    }
    
  return (
   <div style={{width:"100vw",height:"100%",backgroundColor: "#1A1A1D"
}}>
     <h3 className='text-center pt-5' style={{fontFamily:"Cormorant Garamond",color:"#C5A572"}}>
           Raynott <span style={{color:"white"}}>Hotels</span>
           </h3>
       <h5 className='text-center' style={{color:"#ffffffff",fontFamily:"lora"}}>Admin Portal</h5>
    <div className='d-flex justify-content-center align-items-center mb-5' style={{height:"100vh"}}>
     
        <div className='d-flex justify-content-center align-items-center flex-column' style={{ width:"38rem",height:"26rem",backgroundColor:"#ffffffff",borderRadius:"13px",boxShadow:"0 8px 20px rgba(0,0,0,0.12)"}}>
            

     
       
            <input
             onChange={(e)=>setAdminData({...adminData,email:e.target.value})}
               style={{width:"80%"}} className='form-control' type="text" placeholder='Admin Email' /> <br />


            <input
             onChange={(e)=>setAdminData({...adminData,password:e.target.value})} 
               style={{width:"80%"}} className='form-control' type="text" placeholder='Password' /> <br />


<button
 onClick={handleLogin}
  className='btn mt-3' style={{fontFamily:"lora",backgroundColor:"#C5A572",color:"black",width:"70%"}}>Login</button>

<p className='mt-3' style={{fontFamily:"poppins",color:"rgba(80, 84, 87, 1)"}}>*<i class="fa-solid fa-lock"></i>Admin access only</p>

        </div>
            </div>
</div>
  )
}

export default Login