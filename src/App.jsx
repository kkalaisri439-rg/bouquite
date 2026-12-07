import React from "react";
import Home from "../src/Components/Home/Home"; 
import Navbar from "../src/Components/Navbar/Navbar.jsx";
import Categories from "./Components/Categories/Categories.jsx";
import Bestseller from "./Components/Bestseller/Bestseller.jsx";
import Sale from "./Components/Sale/Sale.jsx";
import Footer from "./Components/Footer/Footer.jsx";

const App = () => {
  return (
    <>
      <Navbar />
      <Home />
      <Categories/>
      <Bestseller />
      <Sale />
      <Footer />
    </>
  );
};

export default App;
