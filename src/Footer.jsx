import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer style={{ backgroundColor: "#1A1A1D", color: "#ecf0f1", padding: "3rem 1rem" }}>
      <div className="container">
        <div className="row">

       
          <div className="col-lg-4 mb-4">
           <h3 style={{fontFamily:"Cormorant Garamond",color:"#C5A572"}}>
           Raynott <span style={{color:"white"}}>Hotels</span>
           </h3>
           
            <p style={{ fontFamily: "Inter", fontSize: "0.95rem", color: "#cdd3d8" }}>
             Raynott Hotels provides world-class luxury, comfort, and elegance in every stay. 
      With state-of-the-art facilities, premium interiors, and exceptional hospitality, 
      we redefine the hotel experience for our guests across the globe
            </p>
          </div>

       
          <div className="col-lg-4 mb-4">
            <h5 style={{ fontFamily: "Merriweather, serif", fontWeight: "600", color: "#C5A572" }}>Quick Links</h5>
            <Link to="/" style={{ display: "block", color: "#f1f0ecff", margin: "0.4rem 0", textDecoration: "none" }}>Home</Link>
            <Link to="/departments" style={{ display: "block", color: "#f1f0ecff", margin: "0.4rem 0", textDecoration: "none" }}>Rooms</Link>
            <Link to="/admissions" style={{ display: "block", color: "#f1f0ecff", margin: "0.4rem 0", textDecoration: "none" }}>About Us</Link>
            <Link to="/contact" style={{ display: "block", color: "#f1f0ecff", margin: "0.4rem 0", textDecoration: "none" }}>Contact</Link>
          </div>

          {/* Newsletter + Social */}
          <div className="col-lg-4 mb-4">
            <h5 style={{ fontFamily: "Merriweather, serif", fontWeight: "600", color: "#C5A572" }}>Stay Updated</h5>
            <p style={{ fontFamily: "Inter", fontSize: "0.95rem", color: "#cdd3d8" }}>
              Subscribe to our newsletter for college updates, events, and notices.
            </p>

            <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem" }}>
              <input 
                type="email" 
                placeholder="Your Email" 
                style={{ 
                  padding: "0.5rem", 
                  borderRadius: "5px", 
                  border: "none", 
                  flex: 1 
                }} 
              />
              <button 
                style={{ 
                  backgroundColor: "#C5A572", 
                  color: "#050404ff", 
                  border: "none", 
                  borderRadius: "5px", 
                  padding: "0.5rem 1rem", 
                  cursor: "pointer",
                  fontWeight: "600"
                }}
              >
                <i class="fa-solid fa-arrow-right"></i>
              </button>
            </div>

            <div style={{ display: "flex", gap: "1rem", fontSize: "1.5rem", marginTop: "0.5rem" }}>
              <a href="#"><i className="fab fa-facebook" style={{ color: "#ecf0f1" }}></i></a>
              <a href="#"><i className="fab fa-instagram" style={{ color: "#ecf0f1" }}></i></a>
              <a href="#"><i className="fab fa-linkedin" style={{ color: "#ecf0f1" }}></i></a>
              <a href="#"><i className="fas fa-phone" style={{ color: "#ecf0f1" }}></i></a>
            </div>
          </div>

        </div>

        <hr style={{ borderColor: "#46647a" }} />

     

      </div>
    </footer>
  );
}

export default Footer;
