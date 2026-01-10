import './Customers.css';

function Customers({ name, comment }) {
    return (
        <div className="testimonial-card">
            <div className="quote-icon">“</div>
            <p className="customer-comment">{comment}</p>
            <div className="customer-info">
                <div className="avatar">{name.charAt(0)}</div>
                <span className="customer-name">{name}</span>
            </div>
        </div>
    );
}

export default Customers;