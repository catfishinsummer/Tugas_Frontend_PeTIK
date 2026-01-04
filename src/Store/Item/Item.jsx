function Items({ name, price, pic }) {
    return(
        <div class="hitam" >
        <img  src={pic} alt="item" style={{ 
          width: "250px", 
          height: "200px", 
          objectFit: "cover", 
          borderRadius: "8px"}} />
        <ul>
            <li>Name : {name}</li>
            <li>Price : Rp{price}</li>
        </ul>
        </div>
    )
}

export default Items;