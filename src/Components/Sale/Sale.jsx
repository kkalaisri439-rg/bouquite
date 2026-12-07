import React from 'react'
import "../../Style/Sale.css";
import Newsales from "../../Components/Sale/Sale"
const Sale = () => {
  return (
 <>
 
 <div className="sale-container">
   <div className='sale-section'>
     <p className='sale-title'>Express Yourself Look Fabulous and Feel Confident</p>
    <p className='sale-para'>Pinky Boutique is an affordable fashion brand  offers customization tailor to your unique style</p>
    <p className="sale-content">PINKY BOUQUITE FOR AFFORDABLE SHOPPING EXPERIENCE</p>

   </div>

    <div className='newsale-container'>
   <p className='newsale-title' > New  Sales</p>
   

   <div className="newsale-items">
    {Newsales.map((x)=>(
        <div key={x.id}>
<div>
    <img className='newsale-img' src={x.img} alt="" />
</div>
<div className='newsale-para'>
    <p className='newsale-p'>{x.categories}</p>
    <div className='newsale-price'>
        <span className='currency-symbol'>Rs.</span>
        <span className='price-amount'>{x.price}</span>
        <span style={{marginLeft:"10px"}}>{x.saleprice}</span>
    </div>
<div className='newsale-button'>
      <button className='newsale-but'>View Options</button>
</div>
</div>


        </div>
        
    ))}
    
   </div>

   
    </div>



 </div>
 </>
  )
}

export default Sale