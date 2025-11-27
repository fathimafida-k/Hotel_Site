import React, { useEffect, useState } from 'react'
import Header from './Header'
import { getRoomAPI } from './AllApi';
import HotelCard from './HotelCard';

function AllRooms() {
      const [getRoom,setGetRoom] = useState([])
        console.log(getRoom);
        
         const getRooms=async()=>{
        try{
       const result = await getRoomAPI()
       console.log("get roomcard",result);
       setGetRoom(result.data)
       
        }
        catch(err){
            console.log(err);
            
        }
        }
        useEffect(() => {
         getRooms()
        }, [])
    
  return (
    <div>

        <Header/>
     <div style={{paddingTop:"8rem"}}>
           <h2 className='text-center' style={{fontFamily:"playfair display",color:"#C5A572"}}>All Rooms</h2>

           <div className='row'>
           {getRoom.length ?
          getRoom.map(item => (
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
    </div>
  )
}

export default AllRooms