import './About.css';

function About() {
    return (
        <section className="about-section">
            <div className="about-container">
                <div className="about-text">
                    <h3>Your One-Stop Shop for Everything Rare</h3>
                    <p>
                        Founded in 2026, <strong>Catfish Store</strong> began with a simple 
                        mission: to provide the items that big retailers are too afraid to sell. 
                        Whether you need a snack for lunch, heavy equipment for your backyard 
                        expansion, or specialized chemicals for your lab, we've got you covered.
                    </p>
                    <p>
                        We pride ourselves on 24-hour delivery—even for 16-ton road rollers. 
                        If we don't have it, you probably don't need it!
                    </p>
                </div>
                <div className="about-stats">
                    <div className="stat-box">
                        <span className="stat-number">15k+</span>
                        <span className="stat-label">Happy Clients</span>
                    </div>
                    <div className="stat-box">
                        <span className="stat-number">24/7</span>
                        <span className="stat-label">Fast Shipping</span>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default About;