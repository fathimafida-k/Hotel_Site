import React, { useEffect, useState } from 'react'
import Header from './Header'
import HotelCard from './HotelCard'
import Footer from './Footer'
import { getRoomAPI } from './AllApi'
import { Link } from 'react-router-dom'

function Home() {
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
    const luxurious = getRoom.filter(item=>item.type=="Presidential Suite" || item.type=="Penthouse Suite"   )
  return (
    <div>
        <Header/>
        {/* hero section */}
     <div style={{position:"relative" ,width: "100vw", height: "100vh" }}>
           <div className='homeimg' style={{background:"url('https://images.pexels.com/photos/2507010/pexels-photo-2507010.jpeg')",width:"100vw",height:"100vh",position:"absolute",backgroundSize:"cover", backgroundPosition:"center"}}>
          <div style={{ position:"absolute", inset:0, backgroundColor:"rgba(0,0,0,0.45)" }}></div>
     </div>
     <div className='d-flex justify-content-center align-items-center flex-column' style={{position:"absolute", zIndex: "3",top: "40%", width: "100%",textAlign: "center"}}>
     <h3 style={{fontWeight:"300",color:"#C5A572",fontFamily:"lora"}}>WELCOME TO RAYNOTT HOTELS</h3>
     <h1 style={{fontSize:"3.5rem",color:"white",fontFamily:"lora"}}>Experience Luxury. Redefined.</h1>
     <p style={{fontSize:"1.2rem",color:"rgba(236, 197, 152, 0.89)",fontFamily:"lora"}}>Escape to a world of comfort, elegance, and unforgettable hospitality</p>
     <Link to={'/all'} className='btn fw-bold' style={{backgroundColor:"#C5A572",color:"1A1A1D",fontFamily:"lora"}}>View Rooms</Link>
     </div>
     </div>
        {/*  */}
        {/* Feautured Section */}
  <div className='mt-5'>
      <h2 className='text-center' style={{color:"#1A1A1D",fontFamily:"lora"}}>Premium Collection</h2>
      <div className='row'>
           {getRoom.length ?
          luxurious.map(item => (
            <div className='col-3 m-5'>
              <HotelCard data={item} />
            </div>
          ))
          :
          <div className='text-center' style={{ color: "#456", fontFamily: "Inter", borderRadius: "8px", padding: "10px 20px" }}>
            <h2>No Rooms to display</h2>
          </div>
        }
      </div>
        
  </div>
        {/*  */}
        {/* About */}
         <div className="mt-5" style={{ padding:"0 2rem",width:"100vw",height:"35rem",backgroundColor:"#E8E6E1" }}>
  
    <div className='row mt-5' >
      <div className='col-lg-6'>
        <img className='img-fluid mt-4' style={{width:"100%", height:"30rem",borderRadius:"50px"}} src="https://media.istockphoto.com/id/2046945081/photo/modern-style-luxury-black-living-room-with-city-view-in-the-night-3d-render.jpg?s=612x612&w=0&k=20&c=EptmKtc17Hg_1JloU11XTQdxmXoWBIC0mCwXeXimk08=" alt="" />
      </div>
      <div className='col-lg-6'>
  <h2 className='mt-4 text-center' style={{ fontFamily:'lora', color:'#C5A572', fontWeight:'600' }}>About Us</h2>
<div style={{ color:"#1A1A1D", fontFamily:"playfair display", textAlign:"justify" }}>
  <p>  Raynott Hotels provides world-class luxury, comfort, and elegance in every stay. 
      With state-of-the-art facilities, premium interiors, and exceptional hospitality, 
      we redefine the hotel experience for our guests across the globe.</p>

  <p>  Raynott Hotels provides world-class luxury, comfort, and elegance in every stay. 
      With state-of-the-art facilities, premium interiors, and exceptional hospitality, 
      we redefine the hotel experience for our guests across the globe.</p>

  <p>  Raynott Hotels provides world-class luxury, comfort, and elegance in every stay. 
      With state-of-the-art facilities, premium interiors, and exceptional hospitality, 
      we redefine the hotel experience for our guests across the globe.</p>

    <p>  Raynott Hotels provides world-class luxury, comfort, and elegance in every stay. 
      With state-of-the-art facilities, premium interiors, and exceptional hospitality, 
      we redefine the hotel experience for our guests across the globe.</p>
        <p>  Raynott Hotels provides world-class luxury, comfort, and elegance in every stay. 
      With state-of-the-art facilities, premium interiors, and exceptional hospitality, 
      we redefine the hotel </p>
</div>

  
        

      </div>
    </div>
  </div>

        {/*  */}
        {/* facilities */}
    <div className='mt-5'>
      <h2 className='text-center' style={{color:"#C5A572",fontFamily:"lora"}}>Experience world-class comfort</h2>
        <p className='text-center' style={{color: "#1A1A1D", fontSize: "1.1rem", marginBottom: "50px"}}>
    Experience world-class comfort and luxury with our premium amenities
  </p>
           <div className='row'>
       {/* fac1 */}
         <div className="col-12 col-md-6 col-lg-4 mb-4">
        <div
          style={{
              background: "#FFFFFF",
             borderRadius: "15px",
           padding: "30px 20px",
           boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
            textAlign: "center",
          }}
        >
               <div style={{ fontSize: "2rem", marginBottom: "15px", color: "#C5A572" }}><i class="fa-solid fa-wifi"></i></div>
              <h4 style={{ color: "#1A1A1D", fontFamily: "Lora", marginBottom: "10px" }}>Free WiFi</h4>
          <p style={{ fontSize: "0.9rem", color: "#4A4A4A" }}>
        High-speed internet access throughout the hotel
      </p>
        </div>
      </div>
       {/*  */}
       {/* fac2 */}
            <div className="col-12 col-md-6 col-lg-4 mb-4">
        <div
          style={{
              background: "#FFFFFF",
             borderRadius: "15px",
           padding: "30px 20px",
           boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
            textAlign: "center",
          }}
        >
               <div style={{ fontSize: "2rem", marginBottom: "15px", color: "#C5A572" }}><i class="fa-solid fa-person-swimming"></i></div>
              <h4 style={{ color: "#1A1A1D", fontFamily: "Lora", marginBottom: "10px" }}>Swimming Pool</h4>
          <p style={{ fontSize: "0.9rem", color: "#4A4A4A" }}>
       Indoor and outdoor pools for relaxation and fitness
      </p>
        </div>
      </div>
       {/*  */}
       {/* fac3 */}
           <div className="col-12 col-md-6 col-lg-4 mb-4">
        <div
          style={{
              background: "#FFFFFF",
             borderRadius: "15px",
           padding: "30px 20px",
           boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
            textAlign: "center",
          }}
        >
               <div style={{ fontSize: "2rem", marginBottom: "15px", color: "#C5A572" }}><i class="fa-solid fa-dumbbell"></i></div>
              <h4 style={{ color: "#1A1A1D", fontFamily: "Lora", marginBottom: "10px" }}>Fitness Center</h4>
          <p style={{ fontSize: "0.9rem", color: "#4A4A4A" }}>
    A well-equipped gym  offering a convenient way to stay active
      </p>
        </div>
      </div>
       {/*  */}
       {/* fac-4 */}
         <div className="col-12 col-md-6 col-lg-4 mb-4">
        <div
          style={{
              background: "#FFFFFF",
             borderRadius: "15px",
           padding: "30px 20px",
           boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
            textAlign: "center",
          }}
        >
               <div style={{ fontSize: "2rem", marginBottom: "15px", color: "#C5A572" }}><i class="fa-solid fa-bell-concierge"></i></div>
              <h4 style={{ color: "#1A1A1D", fontFamily: "Lora", marginBottom: "10px" }}>24/7 Room Service</h4>
          <p style={{ fontSize: "0.9rem", color: "#4A4A4A" }}>
 Enjoy the facility of room service right to your door anytime.
      </p>
        </div>
      </div>
       {/*  */}
          {/* fac-5 */}
         <div className="col-12 col-md-6 col-lg-4 mb-4">
        <div
          style={{
              background: "#FFFFFF",
             borderRadius: "15px",
           padding: "30px 20px",
           boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
            textAlign: "center",
          }}
        >
               <div style={{ fontSize: "2rem", marginBottom: "15px", color: "#C5A572" }}><i class="fa-solid fa-utensils"></i></div>
              <h4 style={{ color: "#1A1A1D", fontFamily: "Lora", marginBottom: "10px" }}>On-site Restaurant</h4>
          <p style={{ fontSize: "0.9rem", color: "#4A4A4A" }}>
   Offering dining  guests from casual dining to fine cuisine
      </p>
        </div>
      </div>
       {/*  */}
          {/* fac-6 */}
         <div className="col-12 col-md-6 col-lg-4 mb-4">
        <div
          style={{
              background: "#FFFFFF",
             borderRadius: "15px",
           padding: "30px 20px",
           boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
            textAlign: "center",
          }}
        >
               <div style={{ fontSize: "2rem", marginBottom: "15px", color: "#C5A572" }}><i class="fa-solid fa-spa"></i></div>
              <h4 style={{ color: "#1A1A1D", fontFamily: "Lora", marginBottom: "10px" }}>Spa & Wellness Center</h4>
          <p style={{ fontSize: "0.9rem", color: "#4A4A4A" }}>
 Relax your mind and body at our luxurious spa and wellness.
      </p>
        </div>
      </div>
       {/*  */}
       </div>
       
    </div>
        {/*  */}
        <div>
            <Footer/>
        </div>
    </div>
  )
}

export default Home