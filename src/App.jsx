import { useState } from 'react'
import Header from './Header/Header'
import Items from './Store/Item/Item'
import Customers from './Store/Customers/Customers'
import Footer from './Footer/Footer'



function App() {
const style = {
  textAlign: "center"
};


  return (
    <>
    <Header/>
    <h3>Our Products</h3>
    <div style={{ display: "flex", gap: "20px", justifyContent: "left" }}>
    <Items pic="tetooo.png" id="1" name="Fat Teto Plushie" price={"200.000"}/>
    <Items pic="https://down-id.img.susercontent.com/file/60e3e50c30c1b800f26665a7ffebc4d9" id="2" name="Energen" price={"3.000"}/>
    <Items pic="https://image.astronauts.cloud/product-images/2024/4/INDOMIEMIGORENGACEHPLASTIK90GR_3d4e3664-6bdf-49bd-ac0c-c9dc3294815a_900x900.png" id="3" name="Indomie Aceh" price={"3.500"}/>
    <Items pic="https://pipedreamfittings.com/wp-content/uploads/2024/01/image_STK-00_det-lar-r.jpg" id="4" name="Galvanized Square Steel (6 meter)" price={"130.000"}/>
    <Items pic="https://www.thoughtco.com/thmb/KP4ldk3Kb7rJ8p3j5vFHo-N4QVM=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/crystalmeth-56a129a33df78cf77267fdac.jpg" id="6" name="Fulminated Mercury" price={"36.000"}/>
    </div>
    <div style={{ display: "flex", gap: "20px", justifyContent: "left" }}>
    <Items pic="https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcTIKEPY18NM0FTdZdCTRdoxVMefUBFH_-Y2zO975kAqb8QS5NVq7xsCitSa5sFBrQTNTXaOPwe_0CCIAkxyzpQtKZah_4G-9nauqS08Ms4" id="7" name="Container Ship" price={"114.412.124.532"}/>
    <Items pic="https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full//catalog-image/91/MTA-133322580/aoka_roti_panggang_mantul_aoka_--durian--_trending_kekinian_abis_roti_aoka_full01_acc99e4c.jpg" id="8" name="Aoka Durian" price={"3.000"}/>
    <Items pic="https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcRLKvaCoN6o3-ZJxpxBl-JMpJMId2321otjp0XZ3ecrCzLHDi1WctGi9gI1k9xnDMgFpWPlLURC7ExDvf5D1v7Dpsm-_DQsW69iZEeO2hU" id="9" name="16 Ton Asphalt Road Roller " price={"601.289.998"}/>
    <Items pic="https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQuTIyl8WNkaI5Qj6fdGgEwE-qdVEDrHWz676i94mavNPBZxFg0IAgMbONMUxnKMligYck99pWTp0g49HzayHx1EsCj7N8mDPmMJXoXIYCZiNFAfuRYSKiF5Q" id="10" name="Hydrofluoric acid" price={"2.100.000"}/>
    <Items pic="https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcSkSeYBjHnoXQYAV692BRhhzA_m7kjii5eMmPr2ARG_aGl99jF9UySnPzlBghsYsgWVjjuC22UB3KwZYJn0nG_xNKHeQNsEb77Sp0dK8wo" id="1" name="Javascript for kids book" price={"390.000"}/>
    </div>
    <div style={{ display: "flex", gap: "20px", justifyContent: "left" }}>
    <Items pic="https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcTNlYVsTd1Dehl_e_72fw2rG3Wr4BE5e4taifxZ5Tx6qvi3zbvNOsD3iXTx2eFHeGxE25P0W09ORouIlntjJ-pAwuuw2cimkL5LyR0bnW9KfDnGGuAtMooI" name="Nerd Geek T-Shirt" price={"53.000"}/>
    <Items pic="https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQqLaW-hI8yFUIYYNt-hHTV4x6Jx4XUdOaN94WaafPXjRxGQOV0PQQ7zycr-G4YJjmDzb4cVA0m3Lzh-ypI7xQW_YZeUIhZ3_ewsYBsrUBYWXADmy3W87ff" name="Hadist Arbain" price={"23.000"}/>
    <Items pic="https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQi1MXYw3qwaqaXEJIuPefGp41jReAEE3Jf8SZH9WvjURpWoOOijR8Ut0nedEr12HZOD1tCdaZV_HiXvIcwTdiD8CPdchHw8z3CV0h6m_w" name="Handcuff" price={"500.000"}/>
    <Items pic="https://workwearni.com/wp-content/uploads/2021/07/among-us.png" name="Among us Bag" price={"136.000"}/>
    <Items pic="https://media.karousell.com/media/photos/products/2021/9/30/armoury_toys__16_scale_12__mos_1633000265_36e9ec17_progressive.jpg" name="Osama Bin Laden Action Figure" price={"670.000"}/>
    </div>
<hr />

    <h3>Comment from our fellow Costumers</h3>
    <Customers name="Walter White" comment="Shopping at the catfish store makes everything easy and practical for me." />
<hr />
<Footer nama="Catfish"/>
    </>
  )
}

export default App
