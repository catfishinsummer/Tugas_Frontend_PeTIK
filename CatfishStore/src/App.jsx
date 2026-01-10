import { useState } from 'react';
import './App.css';
import Items from './Store/Item/Item';
import Customers from './Store/Customers/Customers';
import Footer from './Footer/Footer';
import Nav from './Nav/Nav';
import Carousel from './Carousel/Carousel';
import Navpills from './Nav/Navpills';
import About from './About/About';

function App() {
  const categories = ["All Products", "Food", "Machinery", "Chemicals", "Other"];
  const [activeCategory, setActiveCategory] = useState("All Products");

  const allProducts = [
    { pic: "tetooo.png", name: "Fat Teto Plushie", price: "200.000", cat: "Other" },
    { pic: "https://down-id.img.susercontent.com/file/60e3e50c30c1b800f26665a7ffebc4d9", name: "Energen", price: "3.000", cat: "Food" },
    { pic: "https://image.astronauts.cloud/product-images/2024/4/INDOMIEMIGORENGACEHPLASTIK90GR_3d4e3664-6bdf-49bd-ac0c-c9dc3294815a_900x900.png", name: "Indomie Aceh", price: "3.500", cat: "Food" },
    { pic: "https://pipedreamfittings.com/wp-content/uploads/2024/01/image_STK-00_det-lar-r.jpg", name: "Galvanized Square Steel", price: "130.000", cat: "Machinery" },
    { pic: "https://www.thoughtco.com/thmb/KP4ldk3Kb7rJ8p3j5vFHo-N4QVM=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/crystalmeth-56a129a33df78cf77267fdac.jpg", name: "Fulminated Mercury", price: "36.000", cat: "Chemicals" },
    { pic: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcRLKvaCoN6o3-ZJxpxBl-JMpJMId2321otjp0XZ3ecrCzLHDi1WctGi9gI1k9xnDMgFpWPlLURC7ExDvf5D1v7Dpsm-_DQsW69iZEeO2hU", name: "16 Ton Asphalt Road Roller", price: "601.289.998", cat: "Machinery" },
    { pic: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQuTIyl8WNkaI5Qj6fdGgEwE-qdVEDrHWz676i94mavNPBZxFg0IAgMbONMUxnKMligYck99pWTp0g49HzayHx1EsCj7N8mDPmMJXoXIYCZiNFAfuRYSKiF5Q", name: "Hydrofluoric acid", price: "2.100.000", cat: "Chemicals" },
  ];


  const filteredProducts = activeCategory === "All Products" 
    ? allProducts 
    : allProducts.filter(item => item.cat === activeCategory);

  return (
    <div className="app-container">
      <Nav/>
      <Carousel/>
      
      <main className="store-body">
        <Navpills 
          categories={categories} 
          activeCategory={activeCategory} 
          setActiveCategory={setActiveCategory} 
        />

        <h2 id="products" className="section-title">
            {activeCategory === "All Products" ? "Mostly Bought" : activeCategory}
        </h2>
        
        <div className="product-grid">
          {filteredProducts.map((item, index) => (
            <Items 
              key={index}
              pic={item.pic} 
              name={item.name} 
              price={item.price} 
            />
          ))}
        </div>

        <hr className="divider" />
        <h2 id="about" className="section-title">About & Reviews</h2>
        <About/>
        <div className="customer-section">
          <Customers name="Walter White" comment="Shopping at the catfish store makes everything easy." />
          <Customers name="Jesse Pinkman" comment="Yo, the galvanized square steel is top quality!" />
          <Customers name="Saul Goodman" comment="Better call Catfish for the best deals!" />
        </div>
      </main>

      <Footer nama="Catfish"/>
    </div>
  );
}

export default App;