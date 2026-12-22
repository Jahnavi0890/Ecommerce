import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./Categories.css";

const categories = [
  {
    name: "Women",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600",
  },
  {
    name: "Men",
    image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=600",
  },
  {
    name: "Kids",
    image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600",
  },
  {
    name: "Sarees",
    image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=600",
  },
  {
    name: "Kurtis",
    image: "https://i-media.vyaparify.com/vcards/blogs/191590/Long-Length-Kurtis.jpg",
  },
  {
    name: "Ethnic Wear",
    image: "https://images.unsplash.com/photo-1597983073493-88cd35cf93b0?w=600",
  },
];

function Categories() {
  const navigate = useNavigate();
  const location = useLocation();
  const [active, setActive] = useState(null);

  useEffect(() => {
    if (location.state?.t) {
      document.getElementById("collections")?.scrollIntoView({ behavior: "smooth" });
      setActive(location.state.highlight || null);
      const timer = setTimeout(() => setActive(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [location.key]);

  return (
    <section className="categories-section" id="collections">
      <div className="categories-heading">
        <p>EXPLORE OUR COLLECTION</p>
        <h2>Shop By Category</h2>
        <span>Find your style, express your elegance.</span>
      </div>

      <div className="categories-grid">
        {categories.map((category) => (
          <div
            className={`category-card ${active === category.name ? "active" : ""}`}
            key={category.name}
            onClick={() => navigate(`/category/${category.name}`)}
            style={{ cursor: "pointer" }}
          >
            <img src={category.image} alt={category.name} />
            <div className="category-overlay">
              <h3>{category.name}</h3>
              <span>EXPLORE COLLECTION</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Categories;