import "./Kard.css";
const Kard = ({title, price, b1, b2, b3, b4, isPopular = false,}) => {
    return (
        <div className={`kard ${isPopular ? "card-popular" : ""}`}>
            <div className={`kard-header ${isPopular ? "card-popular" : ""}`}>
                <h3>{title}{""}
                    <span className={`${isPopular ? "badge-popular" : ""}`}> 
                        {isPopular ? "Popular" : ""}
                    </span>
                    
                </h3>
                <h1>{price}</h1>
            </div>
            <div clasName="kard-body">
                <ul>
                    <li>{b1}</li>
                    <li>{b2}</li>
                    <li>{b3}</li>
                    <li>{b4}</li>
                </ul>
            <button className={`btn ${isPopular ? "btn-popular" : ""}`}>Purchase Plan</button>
            </div>
        </div>
    )
};

export default Kard;