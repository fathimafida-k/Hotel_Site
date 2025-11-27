import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import Header from './Header';
import { addRoomAPI } from './AllApi';


function Add() {

       const navigate = useNavigate()
       const[roomDetails,setroomDetails]=useState( {num:"",name:"",price:"",type:"", amentities:[],availability:"",desc:"",image:""})
console.log(roomDetails);

const handleAmenityChange = (e) => {
  const value = e.target.value;
  const isChecked = e.target.checked;

  if (isChecked) {
  
    setroomDetails({
      ...roomDetails,
      amentities: [...roomDetails.amentities, value],
    });
  } else {
  
    setroomDetails({
      ...roomDetails,
      amentities: roomDetails.amentities.filter((item) => item !== value),
    })
  }
};
const[preview,setpreview]=useState("")
useEffect(() => {
 
  
   if(roomDetails.image){
     setpreview(URL.createObjectURL(roomDetails.image))
   }
   else{
    setpreview("")
   }
 
}, [roomDetails.image])

      
// // // Api call fn
const handleUpload=async()=>{
     console.log("Button clicked!"); 

      const{ num,name,price,type, amentities,availability,desc,image}= roomDetails

   if(num&&name&&price&&type&&amentities.length>0&&availability&&desc&&image){
 console.log("Validation passed, ready to call API");
        //api

        //reqbody
        const reqBody = new FormData()
        reqBody.append("name",name)
        reqBody.append("num",num)
        reqBody.append("price",price)
        reqBody.append("type",type)
        amentities.forEach(item => reqBody.append("amentities[]", item));
        reqBody.append("availability",availability)
        reqBody.append("desc",desc)
        reqBody.append("image",image)


         const token = sessionStorage.getItem("token");
       
        if(token){
          const reqHeader = {
            "content-type":"multipart/form-data",
            "authorization":`Bearer ${token}`
          }
          try{
     const result = await addRoomAPI(reqBody,reqHeader)
     console.log("room",result);
     if(result.status==200){
        navigate('/admin')
      toast.success("New Room Details added successfully")
    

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
      else{
        toast.warning("Please enter the field completely")
      }
    }
  return (
    <div>
   <Header/>

            <div style={{paddingTop:"4rem"}} className="container mt-4">

    
      <div style={{width:"90vw",backgroundColor:"#ffffffff",borderRadius:"13px",boxShadow:"0 8px 20px rgba(0,0,0,0.12)"}} >
              <h2 className="mb-4 text-center" style={{color:"#C5A572",fontFamily:"lora"}}>Add Room</h2>
      
       <div className='p-5'>
          <div className="d-flex gap-3 mt-3">
                  <div className="w-50">
                    <label>Room Name:</label>
                    <input 
                   onChange={(e)=>setroomDetails({...roomDetails,name:e.target.value})}
                      type="text" className="form-control mt-1"  />
                  </div>

                  <div className="w-50">
                    <label>Room No:</label>
                    <input 
                    onChange={(e)=>setroomDetails({...roomDetails,num:e.target.value})}
                      type="text" className="form-control mt-1"  />
                  </div>
                </div>

     
       <div className="d-flex gap-3 mt-3">
                  <div className="w-50">
                    <label>Room Type:</label>
                     <select
  
      onChange={(e)=>setroomDetails({...roomDetails,type:e.target.value})}
    className="form-control"
  >
    <option value="">Select Type</option>
       <option value="Deluxe Room">Deluxe Room</option>
         <option value="Superior Room">Superior Room</option>
          <option value="Premium Room">Premium Room</option>
           <option value="Executive Room">Executive Room</option>
             <option value="Junior Suite">Junior Suite</option>
               <option value="Family Suite">Family Suite</option>
                 <option value="Honeymoon Suite">Honeymoon Suite</option>
                  <option value="Presidential Suite">Presidential Suite</option>
                     <option value="Penthouse Suite">Penthouse Suite</option>
     
  </select>
                  </div>
                  <div className="w-50">
                    <label>Price per Night:</label>
                    <input 
                  onChange={(e)=>setroomDetails({...roomDetails,price:e.target.value})}
                      type="text" className="form-control mt-1"  />
                  </div>
                </div>
 
       
  
<label className='mt-4' style={{ fontWeight: "600", color: "#1A1A1D" }}>Amenities:</label>

<div
  style={{
    display: "flex",
    flexWrap: "wrap",
    gap: "15px",
    marginTop: "10px",
  }}
>
  <label>
    <input
    onChange={handleAmenityChange}
     type="checkbox" value="Sea View" /> Sea View
  </label>

  <label>
    <input
    onChange={handleAmenityChange}
     type="checkbox" value="Mini Bar" /> Mini Bar
  </label>

  <label>
    <input
    onChange={handleAmenityChange}
     type="checkbox" value="Free Parking" /> Free Parking
  </label>

  <label>
    <input 
    onChange={handleAmenityChange}
    type="checkbox" value=" Pool Access" /> Swimming Pool Access
  </label>

  <label>
    <input 
    onChange={handleAmenityChange}
    type="checkbox" value="SPA Access" /> SPA Access
  </label>

  <label>
    <input
    onChange={handleAmenityChange}
     type="checkbox" value="Room Service" /> Private Pool
  </label>

  <label>
    <input
    onChange={handleAmenityChange}
     type="checkbox" value="Butler Service" /> Butler Service
  </label>

  <label>
    <input
    onChange={handleAmenityChange}
     type="checkbox" value="Workspace" /> Workspace
  </label>

  <label>
    <input
    onChange={handleAmenityChange}
     type="checkbox" value="Jacuzzi" /> Jacuzzi
  </label>
  <label>
    <input
    onChange={handleAmenityChange}
     type="checkbox" value="Kitchenette" /> Kitchenette
  </label>

</div>
        
     <div className="w-50">
                    <label>Description</label>
                    <textarea
                  onChange={(e)=>setroomDetails({...roomDetails,desc:e.target.value})}
                      type="text" className="form-control mt-1"></textarea>
                  </div>  

        

       
       <div className="w-50 mt-3">
                    <label>Availablity:</label>
                     <select
  
      onChange={(e)=>setroomDetails({...roomDetails,availability:e.target.value})}
    className="form-control"
  >
    <option value="">Select</option>
       <option className='text-success' value="Available">Available</option>
             <option className='text-danger' value="Occuppied">Occuppied</option>
              <option className='text-warning' value="Under Maintanence">Under Maintanence</option>
         
     
  </select>
                  </div>

        
        

       
       
        <label className='mt-4'>Image</label>
      <label
  htmlFor="chooseFile"
  className="d-flex justify-content-center align-items-center border rounded"
  style={{
    width: "100px",
    height: "100px",
    cursor: "pointer",
    backgroundColor: "#f8f9fa",
    overflow: "hidden",
  }}
>
  
    {preview ? (
    <img
      src={preview}
      alt="Preview"
      style={{ width: "100%", height: "100%", objectFit: "cover" }}
    />
  ) : (
    <span style={{ fontSize: "2rem", color: "#888" }}>+</span>
  )} 

</label>
<input
   onChange={(e) =>
    setroomDetails({ ...roomDetails, image: e.target.files[0] })
  }
  id="chooseFile"
  type="file"
  style={{ display: "none" }}
/>


  

     

     
        <div className='d-flex justify-content-center align-items-center mt-4'>
            <button 
            onClick={handleUpload}
              style={{backgroundColor:"#C5A572",fontFamily:"lora",color:'#1A1A1D'}} type="button" className="btn  mb-5  fw-bold">Upload</button>
        </div>

       </div>
      </div>
    </div>
    </div>
  )
}

export default Add