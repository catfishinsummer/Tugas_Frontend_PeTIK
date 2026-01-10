import './Items.css';

function Items({ name, price, pic }) {
    return (
        <div className="item-card">
            <div className="image-container">
                <img src={pic} alt={name} className="item-image" />
            </div>
            <div className="item-details">
                <h3 className="item-name">{name}</h3>
                <p className="item-price">Rp {price.toLocaleString()}</p>
                <button className="buy-button">Add to Cart</button>
            </div>
        </div>
    );
}

export default Items;