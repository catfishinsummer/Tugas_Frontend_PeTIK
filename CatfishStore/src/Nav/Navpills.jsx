import './Navpills.css';

function Navpills({ categories, activeCategory, setActiveCategory }) {
    return (
        <div className="pills-container">
            {categories.map((cat) => (
                <button 
                    key={cat} 
                    className={activeCategory === cat ? "pill-btn active" : "pill-btn"}
                    onClick={() => setActiveCategory(cat)}
                >
                    {cat}
                </button>
            ))}
        </div>
    );
}

export default Navpills;