import './Nav.css';

function Nav() {
    return (
        <nav className="navbar">
            <div className="nav-container">
                <div className="nav-logo">
                    <a href="#">
                    <span className="logo-fish">🐟</span> Catfish<span>Store</span>

                    </a>
                </div>
                
                <ul className="nav-links">
                    <li><a href="#products">Products</a></li>
                    <li><a href="#about">About</a></li>
                </ul>
            </div>
        </nav>
    );
}

export default Nav;