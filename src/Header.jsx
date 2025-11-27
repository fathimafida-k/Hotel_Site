import React, { use, useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";



function Header() {
  const navigate = useNavigate()
  const handleLogout=()=>{
    sessionStorage.clear()
    navigate('/')
  }
  return (
    <Navbar
      expand="lg"
      style={{
        padding: "0.7rem 2rem",
        backgroundColor: "#1A1A1D",
        
      }}
      fixed="top"
    >
      <Container fluid className="d-flex align-items-center">

        <div className="d-flex align-items-center">
          <Link to="/" className="d-flex align-items-center" style={{ textDecoration: "none" }}>
           <h3 style={{fontFamily:"Cormorant Garamond",color:"#C5A572"}}>
           Raynott <span style={{color:"white"}}>Hotels</span>
           </h3>
          </Link>
        </div>

        <Navbar.Toggle aria-controls="main-navbar" className="ms-auto" />

   

        <Navbar.Collapse
          id="main-navbar"
          className="justify-content-center"
          style={{ flexGrow: 1 }}
        >
      {!sessionStorage.getItem("token")  &&
      <Nav style={{ gap: "2rem", fontWeight: 500 }}>

            <Nav.Link as={Link} to="/" style={{ color: "#FFFFFF" }}>
              Home
            </Nav.Link>
          
           
       



            <Nav.Link as={Link} to="/all"  style={{ color: "#FFFFFF" }}>
          Rooms
            </Nav.Link>
           
              <Nav.Link as={Link} to="/login"  style={{ color: "#FFFFFF" }}>
               <i class="fa-solid fa-lock"></i>Admin
            </Nav.Link>
            


          </Nav>}
        </Navbar.Collapse>

        <div>

          
  

     {sessionStorage.getItem("token") ? <button
      onClick={handleLogout}
        className="btn"
        style={{
          backgroundColor: "#C5A572",
          color: "#1A1A1D",
          padding: "0.45rem 1.2rem",
          borderRadius: "6px",
          fontWeight: "600",
          letterSpacing: "0.3px",
          fontFamily:"lora"
        }}
      >
       <i className="fa-solid fa-right-from-bracket"></i> Logout
      </button>:
      <Link
        to="/all"
        className="btn"
        style={{
          backgroundColor: "#C5A572",
          color: "#1A1A1D",
          padding: "0.45rem 1.2rem",
          borderRadius: "6px",
          fontWeight: "600",
          letterSpacing: "0.3px",
          fontFamily:"lora"
        }}
      >
     Explore
      </Link>
      }
      

        </div>
      </Container>
    </Navbar>
  );
}

export default Header;
