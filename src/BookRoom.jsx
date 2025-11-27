import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getOneRoomAPI} from "./AllApi";
import { toast } from "react-toastify";
getOneRoomAPI
function BookRoom() {

  const { id } = useParams();
  const navigate = useNavigate();



  const [getRoom,setGetRoom] = useState([])
        console.log(getRoom);
        
         const getRooms=async()=>{
        try{
       const result = await getOneRoomAPI(id)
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
    







  const [room, setRoom] = useState(null);
  const [nights, setNights] = useState(1);

  const [booking, setBooking] = useState({
    name: "",
    email: "",
    phone: "",
    checkIn: "",
    checkOut: "",
    guests: 1,
    roomID: "",
    roomName: "",
    totalPrice: "",
    paymentMethod: ""
  });

  // Fetch room details
  useEffect(() => {
    loadRoomDetails();
  }, []);

  const loadRoomDetails = async () => {
    try {
      const result = await getOneRoomAPI(id);
      if (result.status === 200) {
        setRoom(result.data);
      }
    } catch (err) {
      console.log(err);
    }
  };

  // Auto-update total price when room or nights change
  useEffect(() => {
    if (room?.price && booking.checkIn && booking.checkOut) {
      const d1 = new Date(booking.checkIn);
      const d2 = new Date(booking.checkOut);
      const diff = (d2 - d1) / (1000 * 60 * 60 * 24);

      const nightsCount = diff > 0 ? diff : 1;
      setNights(nightsCount);

      setBooking(prev => ({
        ...prev,
        roomID: room._id,
        roomName: room.roomName,
        totalPrice: nightsCount * room.price,
      }));
    }
  }, [room, booking.checkIn, booking.checkOut]);

  // Handle booking
//   const handleBooking = async () => {
//     const { name, email, phone, checkIn, checkOut, guests, roomID, roomName, totalPrice, paymentMethod } = booking;

//     if (!name || !email || !phone || !checkIn || !checkOut || !guests || !paymentMethod) {
//       toast.warning("Please fill all the details");
//       return;
//     }

//     const reqBody = {
//       name,
//       email,
//       phone,
//       checkIn,
//       checkOut,
//       guests,
//       roomID,
//       roomName,
//       totalPrice,
//       paymentMethod
//     };

//     const token = sessionStorage.getItem("token");

//     if (token) {
//       const reqHeader = {
//         "Content-Type": "application/json",
//         Authorization: `Bearer ${token}`,
//       };

//       try {
//         const result = await newBookingAPI(reqBody, reqHeader);

//         if (result.status === 200) {
//           toast.success("Booking Confirmed!");
//           navigate(`/rooms/${room._id}`);
//         } else {
//           toast.error(result.response.data);
//         }

//       } catch (err) {
//         console.log(err);
//       }

//     } else {
//       toast.warning("Please login to complete booking");
//       navigate("/login");
//     }
//   };

  return (
    <div style={{ maxWidth: "900px", margin: "3rem auto", padding: "1rem" }}>

      <h2
        style={{
          fontFamily: "Playfair Display",
          marginBottom: "1rem",
          color: "#0A1A36",
          textAlign: "center"
        }}
      >
        Book Your Stay
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "2rem"
        }}
      >
       
        <div
          style={{
            background: "#f8f9fa",
            padding: "1.5rem",
            borderRadius: "10px",
            boxShadow: "0 0 10px rgba(0,0,0,0.08)"
          }}
        >
          <h4 style={{ marginBottom: "1rem" }}>
            Room Summary
          </h4>

           
            <>
              <p><strong>Room:</strong>{getRoom.name}</p>
              <p><strong>Price per Night:</strong> ₹{getRoom.price}</p>

              <label>Check-in Date:</label>
              <input
                type="date"
                className="form-control"
                onChange={(e) =>
                  setBooking({ ...booking, checkIn: e.target.value })
                }
              />

              <label style={{ marginTop: "1rem" }}>Check-out Date:</label>
              <input
                type="date"
                className="form-control"
                onChange={(e) =>
                  setBooking({ ...booking, checkOut: e.target.value })
                }
              />

              <label style={{ marginTop: "1rem" }}>No of Guests:</label>
              <input className="form-control" type="number" name="" id="" />
               <label style={{ marginTop: "1rem" }}>No of nights:</label>
              <input className="form-control" type="number" name="" id="" />

              <hr />

             

              <p style={{ fontSize: "1.1rem", fontWeight: "600" }}>
                Total: ₹ {booking.totalPrice || 0}
              </p>

              <label>Payment Method:</label>
              <select
                className="form-control"
                onChange={(e) =>
                  setBooking({ ...booking, paymentMethod: e.target.value })
                }
              >
                <option value="">Select Payment Method</option>
                <option value="PAY_AT_HOTEL">Pay at Hotel</option>
                <option value="ONLINE">Online Payment</option>
              </select>
            </>
          
        </div>

        {/* Right Panel: Guest Info */}
        <div
          style={{
            background: "#f8f9fa",
            padding: "1.5rem",
            borderRadius: "10px",
            boxShadow: "0 0 10px rgba(0,0,0,0.08)"
          }}
        >
          <h4>Guest Information</h4>

          <label>Full Name</label>
          <input
            type="text"
            className="form-control"
            onChange={(e) => setBooking({ ...booking, name: e.target.value })}
          />

          <label style={{ marginTop: "1rem" }}>Email</label>
          <input
            type="email"
            className="form-control"
            onChange={(e) => setBooking({ ...booking, email: e.target.value })}
          />

          <label style={{ marginTop: "1rem" }}>Phone Number</label>
          <input
            type="text"
            className="form-control"
            onChange={(e) => setBooking({ ...booking, phone: e.target.value })}
          />

          <button
            // onClick={handleBooking}
            style={{
              marginTop: "1.5rem",
              width: "100%",
              background: "#1A1A1D",
              color: "#C5A572",
              border: "none",
              padding: "0.8rem",
              fontSize: "1rem",
              borderRadius: "5px",
              cursor: "pointer",
              fontWeight: "600"
            }}
          >
            Confirm Booking
          </button>
        </div>

      </div>
    </div>
  );
}

export default BookRoom;
