import React, { useState, useEffect } from "react";
import "../../Style/Bestseller.css";
import Bestsellerdata from "../../Components/Bestseller/Bestseller.js";

const Bestseller = () => {
  const [selectedCategories, setSelectedCategories] = useState("Lehengas");

  return (
    <div className="bestseller-container">
      <p className="bestseller-title">BESTSELLER</p>

      {/* Buttons for selecting categories */}
      <div className="bestseller-button">
        <button
          className="lehenga-button"
          onClick={() => setSelectedCategories("Lehengas")}
        >
          Lehengas
        </button>
        <button
          className="sarees-button"
          onClick={() => setSelectedCategories("Sarees")}
        >
          Sarees
        </button>
        <button
          className="kurthis-button"
          onClick={() => setSelectedCategories("Kurthis")}
        >
          Kurthis
        </button>
        <button
          className="choils-button"
          onClick={() => setSelectedCategories("Choils")}
        >
          Choils
        </button>
        <button
          className="gowns-button"
          onClick={() => setSelectedCategories("Gowns")}
        >
          Gowns
        </button>
        {/* Add more buttons for other categories */}
      </div>

      {selectedCategories === "Lehengas" && (
        <div className="bestsellerlehengacontainer-1">
       
       <div className="flex items-center justify-between mb-2">
  <p className="lehengas-title"> LEHENGAS</p>
             
     <div className="view-button">
        <button className="view-but">View all</button>
      </div>
       </div>
            
             
          <div className="bestsellerlehengas-container">

       
            {Bestsellerdata.Lehengas.map((x) => (
              <div className="bestsellerlehengas-items" key={x.id}>
                <div>
                  <img className="img" src={x.img} alt={x.name} />
                </div>
                <div className="para">
                  <p>{x.category}</p>
                  <p>Price:{x.price}</p>
                  <button className="choose-but">Choose Options</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {selectedCategories === "Sarees" && (
        <div className="bestsellersarees-container-1">
          <p className="saree-title">SAREES.</p>
          <div className="bestsellersarees-container">
            {Bestsellerdata.Sarees.map((x) => (
              <div className="bestsellersaree-items" key={x.id}>
                <div>
                  <img className="img" src={x.img} alt="" />
                </div>
                <div className="para1">
                  <p>{x.category}</p>
                  <p>Price:{x.price}</p>
                  <button className="choose-but">Choose Option</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {selectedCategories === "Kurthis" && (
        <div className="bestsellerkurthis-container-1">
          <p className="kurthis-title">KURTHIS.</p>
          <div className="bestsellerkurthis-container">
            {Bestsellerdata.Kurthis.map((x) => (
              <div className="bestsellerkurthis-items" key={x.id}>
                <div>
                  <img className="img" src={x.img} alt="" />
                </div>
                <div className="para1">
                  <p>{x.category}</p>
                  <p>Price:{x.price}</p>
                  <button className="choose-but">Choose Option</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {selectedCategories === "Choils" && (
        <div className="bestsellercholis-container-1">
          <p className="cholis-title">CHOLIS:</p>
          <div className="bestsellercholis-container">
            {Bestsellerdata.Choils.map((x) => (
              <div className="bestseller-items" key={x.id}>
                <div>
                  <img className="img" src={x.img} alt="" />
                </div>
                <div className="para1">
                  <p>{x.category}</p>
                  <p>Price:{x.price}</p>
                  <button className="choose-but">Choose Options</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {selectedCategories === "Gowns" && (
        <div className="bestsellergown-container-1">
          <p className="gowns-title">GOWNS:</p>
          <div className="bestsellergown-container">
            {Bestsellerdata.Gowns.map((x) => (
              <div className="bestsellergown-items" key={x.id}>
                <div>
                  <img className="img" src={x.img} alt="" />
                </div>
                <div className="para1">
                  <p>{x.category}</p>
                  <p>Price:{x.price}</p>
                  <button className="choose-but">Choose Options</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}


    
    </div>
  );
};

export default Bestseller;
