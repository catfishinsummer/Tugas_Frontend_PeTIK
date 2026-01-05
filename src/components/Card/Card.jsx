import "./Card.css";

function Card( { kelas, harga, l1, l2, l3, l4} ) {

    
    return (
        <div>
            {/* free */}
         <div className="body-card">
            <div className="cardd">
            <div className="card-head">
                <tr>
                    <td colSpan={2} >{kelas}</td>
                </tr>
                <div style={{textAlign: "start" }}>
                    <span>{harga}</span>
                    <span className="mon">month</span>
                </div>
            </div>
            </div>
                <tr>
                    <td colSpan={2} >
                        <ul>
                            <li>{l1}</li>
                            <li>{l2}</li>
                            <li>{l3}</li>
                            <li>{l4}</li>
                        </ul>
                    </td>
                </tr>
                        <button className="btn">Purchase Plan</button>
            </div>
        </div>
    )
}
export default Card;