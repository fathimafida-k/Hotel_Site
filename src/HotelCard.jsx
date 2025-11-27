import React from "react";
import Card from "react-bootstrap/Card";
import { Link } from "react-router-dom";
import SERVER_URL from "./SERVER_URL";

function HotelCard({data}) {
  

  return (
    <Card
      style={{
        width: "22rem",
        borderRadius: "18px",
        overflow: "hidden",
        boxShadow: "0 8px 25px rgba(0,0,0,0.2)",
        background: "#FFFFFF",
        border: "none",
        transition: "0.3s",
        cursor: "pointer",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
    >
      {/* IMAGE */}
      <Card.Img
        variant="top"
           src={`${SERVER_URL}/uploads/${data?.image}`}
        style={{
          height: "250px",
          objectFit: "cover",
        }}
      />

      <Card.Body style={{ padding: "1.5rem" }}>
       
        <h5
          style={{
            fontFamily: "Lora",
            fontWeight: "700",
            color: "#C5A572",
            marginBottom: "5px",
            fontSize: "1.3rem",
          }}
        >
          {data?.name}
        </h5>

        {/* Room Type */}
        <p
          style={{
            fontSize: "0.95rem",
            color: "#4A4A4A",
            marginBottom: "10px",
            fontWeight: "500",
          }}
        >
          {data?.type}
        </p>

        <p
          style={{
            height: "3.3rem",
            fontSize: "0.95rem",
            color: "#4A4A4A",
            marginBottom: "15px",
            lineHeight: "1.4",
           whiteSpace: "nowrap",       
          overflow: "hidden",
             textOverflow: "ellipsis", 
          }}
        >
          {data?.desc}
        </p>

   
        <h4
          className="text-center"
          style={{
            color: "#1A1A1D",
            fontWeight: "700",
            fontFamily: "Lora",
            marginBottom: "15px",
            fontSize: "1.4rem",
          }}
        >
          ₹ {data?.price} / night
        </h4>

      
        <div
          style={{
            display: "flex",
            gap: "10px",
            flexWrap: "wrap",
            justifyContent: "center",
            marginBottom: "15px",
          }}
        >
          {data?.amentities?.slice(-3).map((amenity, index) => (
            <span
              key={index}
              style={{
                fontSize: "0.85rem",
                padding: "5px 10px",
                border: "1px solid #C5A572",
                borderRadius: "12px",
                color: "#1A1A1D",
              }}
            >
              {amenity}
            </span>
          ))}
        </div>

    
        <Link to={`/rooms/${data?._id}`}>
          <button
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: "10px",
              border: "none",
              background: "#C5A572",
              color: "white",
              fontFamily: "Poppins",
              fontSize: "1rem",
              fontWeight: "600",
              transition: "0.3s",
            }}
          >
            View
          </button>
        </Link>
      </Card.Body>
    </Card>
  );
}

export default HotelCard;
