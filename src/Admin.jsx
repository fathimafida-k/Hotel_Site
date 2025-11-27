import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Table from 'react-bootstrap/Table';
import Header from './Header';
import Footer from './Footer';
import { deleteRoomAPI, getRoomAPI } from './AllApi';
function Admin() {
    const [getRoom,setGetRoom] = useState([])
    console.log(getRoom);
    
     const getRooms=async()=>{
    try{
   const result = await getRoomAPI()
   console.log("get room",result);
   setGetRoom(result.data)
   
    }
    catch(err){
        console.log(err);
        
    }
    }
    useEffect(() => {
     getRooms()
    }, [])

      const deleteRooms=async(id)=>{
      const token = sessionStorage.getItem("token")
      console.log(token);
      
        if(token){
      const reqHeader={
        "content-type" : "application/json",
         "authorization": `Bearer ${token}`
    }
    try{
      const result=await deleteRoomAPI(id,reqHeader)
      console.log("deleted",result);
      if (result.status==200) {
       getRooms()
            
       
      }
      

    }
    catch(err){
      console.log();
      
    }
  }
  }

  return (
    <div>
        <Header/>

                       <div style={{marginTop:"8rem"}}>
                           <h2 className="text-center mt-5 "
    style={{ fontFamily: "lora", fontWeight: 600, color: "#C5A572" }}>
Manage Rooms
  </h2>

             <Link to="/add">
        <button
        className='ms-5 fw-bold'
          style={{
            backgroundColor: "#1A1A1D",
            color: "#C5A572",
            padding: "10px 20px",
            border: "none",
            borderRadius: "8px",
            marginBottom: "20px",
            fontFamily:"lora"
          }}
        >
          <i class="fa-solid fa-plus"></i> Add New Room
        </button>
      </Link>

<div style={{ width: "100%", overflowX: "auto", padding: "20px" }}>
   {getRoom.length>0  ? <Table bordered hover >
  <thead>
    <tr>
      <th className="text-center" style={{backgroundColor:"#1A1A1D",color:"#C5A572"}}>Room No</th>
      <th className="text-center" style={{backgroundColor:"#1A1A1D",color:"#C5A572"}}>Name</th>
      <th className="text-center" style={{backgroundColor:"#1A1A1D",color:"#C5A572"}}>Type</th>
      <th className="text-center" style={{backgroundColor:"#1A1A1D",color:"#C5A572"}}>Availability</th>
      <th className="text-center" style={{backgroundColor:"#1A1A1D",color:"#C5A572"}}>View</th>
      <th className="text-center" style={{backgroundColor:"#1A1A1D",color:"#C5A572"}}><i className="fa-solid fa-ellipsis"></i></th>
      {/* <th className="text-center" style={{backgroundColor:"#1A1A1D",color:"#C5A572"}}><i className="fa-solid fa-ellipsis"></i></th> */}
    </tr>
  </thead>

  <tbody>
   {getRoom?.map((room)=>(
  <tr className="text-center">
      <td>{room.num}</td>
      <td>{room.name}</td>
      <td>{room.type}</td>
      <td>{room.availability
}</td>
      <td>
        <div className='d-flex justify-content-center'>
          <Link to={`/rooms/${room._id}`} className='btn text-center' style={{color:"#1A1A1D",border:"1px solid #1A1A1D"}}>View</Link>
        </div>
      </td>
      {/* <td>
        <i className="fa-regular fa-pen-to-square"></i>
      </td> */}
      <td>
        <button
        onClick={()=>deleteRooms(room._id)}
         className='btn text-danger'><i className="fa-solid fa-trash"></i></button>
      </td>
    </tr>
   )) }
  </tbody>
</Table> :
<p className='text-center' style={{color:"rgba(74, 75, 78, 1)"}}>No Rooms Added yet</p>
}

</div>




                       </div>
                       <div>
                
                       </div>
    </div>
  )
}

export default Admin