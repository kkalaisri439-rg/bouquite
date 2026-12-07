import react from "react"
import "../../Style/Footer.css"
const Footer=()=>{
   return(
    <>
    
    <div className="footer-section">

   
   <div className="footer-container">


<div className="footer-items">
    <p>Quick Navigation</p>
    <div className="footer-link">
        <span>Home</span>
        <span>Shop</span>
        <span>New Collection</span>
        <span>Aboutus</span>
        <span>Contactus</span>
    </div>
</div>

<div className="footer-items">
    <p>Info</p>
   <div className="footer-info">
     <span>Shipping Policies</span>
    <span>Term of services</span>
    <span>Return and Refund Policy</span>
    <span>Privacy Policies</span>
   </div>
</div>

<div className="footer-items">
    <p> Our Mission</p>
    <div className="footer-mission">
        <span>At Bouquite, we curate exclusive, high-quality products that bring elegance and luxury to your lifestyle, offering an exceptional shopping experience with every purchase</span>
    </div>
</div>


   </div>


   <div className="footer-email">
    <p>Subscribe to our Email</p>
    <input type="email" placeholder="Email" />
   </div>


  <div className="footer-copyright">
    <span>
        @ 2025 Pinky Bouquite Copy rights
    </span>
  </div>


  
    </div> 

   
    </>
   )
}
export default Footer;