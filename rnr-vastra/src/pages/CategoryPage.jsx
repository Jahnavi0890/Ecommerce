import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Products from "../components/Products";

export default function CategoryPage() {
  const { name } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [name]);

  return (
    <div>
      <button
        onClick={() => navigate("/")}
        style={{
          margin: "20px 50px",
          padding: "10px 20px",
          border: "none",
          borderRadius: "20px",
          background: "#4a0d24",
          color: "#fff",
          cursor: "pointer",
        }}
      >
        ← Back to Home
      </button>
      <Products category={name} />
    </div>
  );
}