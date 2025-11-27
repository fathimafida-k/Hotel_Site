import React, { useEffect } from 'react'
import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Header from './Header'
import { getOneRoomAPI } from './AllApi'
import SERVER_URL from './SERVER_URL'
import { toast } from 'react-toastify'


function RoomDetails() {
  const {id} = useParams()
const navigate = useNavigate()
     const [room,setRoom] = useState([])
    
        
         useEffect(() => {
            getRoomDetails()
         }, [])
         
         const getRoomDetails=async()=>{
              try{
         
              const result=await getOneRoomAPI(id)
              console.log("details room",result);
              if(result.status==200){
           setRoom(result.data)
              }
          
               
              }
              catch(err){
                console.log(err);
                
              }
           }

            const handleOrderClick = () => {
  if(room.availability
=="Available"){
    navigate(`/booking/${room._id}`)
  }
  else{
    toast.warning(`The room is ${room.availability}`)
  }

    
};
   
//  const handleOrderClick = () => {
//   const token = sessionStorage.getItem("token");

//   if (token) {
//     navigate(`/order/${product._id}`);
//   } else {
 
//     navigate("/login", { state: { from: `/order/${product._id}` } });
//   }
// };

  return (
   <>
  <Header />

  <div style={{ background: "#E8E6E1", minHeight: "100vh", padding: "6rem 0" }}>
    <div className="container">
      <div className="row g-5 align-items-start">

      
        <div className="col-lg-6">
          <div
            style={{
              borderRadius: "20px",
              overflow: "hidden",
              boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
              border: "4px solid #C5A572",
            }}
          >
            <img
src={`${SERVER_URL}/uploads/${room?.image}`}
              style={{ width: "100%", height: "450px", objectFit: "cover" }}
              alt=""
            />
          </div>
        </div>

        <div className="col-lg-6">
          <div
            style={{
              background: "#FFFFFF",
              padding: "30px 40px",
              borderRadius: "18px",
              boxShadow: "0px 10px 25px rgba(0,0,0,0.15)",
              borderTop: "8px solid #C5A572",
              color: "#1A1A1D",
            }}
          >
          
            <h1
              style={{
                fontFamily: "Playfair Display",
                color: "#1A1A1D",
                fontWeight: "700",
                marginBottom: "10px",
              }}
            >
            {room.name}
            </h1>

          
            <p style={{ fontSize: "1.1rem", opacity: "0.8", marginBottom: "5px" }}>
              Room Number: <strong>{room.num}</strong>
            </p>
            <p
              style={{ fontSize: "1.1rem", marginBottom: "15px", color: "#C5A572" }}
            >
              {room.type}
            </p>

       
       {room.availability == "Available" &&     <p
              style={{
                border:"1px solid #C5A572",
                color: "green",
                 width:"6rem",
                padding: "6px 14px",
                borderRadius: "6px",
                fontWeight: 600,
                marginBottom: "20px",
              }}
            >
              {room.availability}
            </p>}
               {room.availability == "Under Maintanence" &&     <p
              style={{
                border:"1px solid #C5A572",
                color: "yellow",
                 width:"8rem",
                padding: "6px 14px",
                borderRadius: "6px",
                fontWeight: 600,
                marginBottom: "20px",
              }}
            >
              {room.availability}
            </p>}
               {room.availability == "Occuppied" &&     <p
              style={{
                border:"1px solid #C5A572",
                color: "red",
                 width:"7rem",
                padding: "6px 14px",
                borderRadius: "6px",
                fontWeight: 600,
                marginBottom: "20px",
              }}
            >
              {room.availability}
            </p>}

            <h2
              style={{
                color: "#C5A572",
                fontWeight: "700",
                margin: "10px 0 15px",
                fontSize: "2rem",
              }}
            >
              ₹ {room.price} / night
            </h2>

            <div style={{ marginBottom: "25px" }}>
              <h4 style={{ fontWeight: 700 }}>Description</h4>
              <p style={{ opacity: 0.85, lineHeight: "1.6" }}>{room.desc}</p>
            </div>

         
            <div style={{ marginBottom: "20px" }}>
              <h4 style={{ fontWeight: 700, marginBottom: "10px" }}>Amenities</h4>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                {room.amentities &&
                  room.amentities.map((item) => (
                    <span
                    
                      style={{
                        padding: "8px 14px",
                        color: "#C5A572",
                        borderRadius: "8px",
                        fontSize: "0.9rem",
                        border: "1px solid #C5A572",
                      }}
                    >
                      {item}
                    </span>
                  ))} 
              </div>
            </div>

         
            <div style={{ marginTop: "30px", display: "flex", gap: "15px" }}>
        
           
              <button
                
                style={{
                  backgroundColor:room.availability != "Available" ? "rgba(116, 120, 118, 1)" : "#C5A572",
                  color: "white",
                  padding: "14px 32px",
                  borderRadius: "10px",
                  fontWeight: "700",
                  border: "none",
                  fontSize: "1.1rem",
                  cursor: "pointer",
                  boxShadow: "0 5px 15px rgba(0,0,0,0.3)",
                  transition: "0.3s",
                }}
                  onClick={handleOrderClick}
           
              >
                Book Now
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  </div>
</>

  )
}

export default RoomDetails