import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";

const FavRecipes = () => {
  const [recipes, setRecipes] = useState([]);
  const [favourites, setFavourites] = useState([]);

  useEffect(() => {
    // Load favourites from localStorage
    const saved = localStorage.getItem("favourites");
    if (saved) {
      setFavourites(JSON.parse(saved));
    }

    // Fetch all recipes
    const fetchRecipes = async () => {
      try {
        const data = await fetch("https://dummyjson.com/recipes");
        const response = await data.json();
        setRecipes(response.recipes);
      } catch (error) {
        console.log("Error fetching recipes:", error);
      }
    };

    fetchRecipes();
  }, []);

  // Filter only favourite recipes
  const favRecipes = recipes.filter((recipe) =>
    favourites.includes(recipe.id)
  );

  // Delete a recipe from favourites
  const deleteFn = (id) => {
    const updated = favourites.filter((favId) => favId !== id);
    setFavourites(updated);
    localStorage.setItem("favourites", JSON.stringify(updated));
  };

  return (
    <>
      <Navbar />

      {/* Heading */}
      <div
        className="text-center py-5 mb-4"
        style={{
          background: "linear-gradient(90deg, #fbb69dff, #ff6347)",
          color: "white",
          boxShadow: "0px 4px 10px rgba(0,0,0,0.1)",
        }}
      >
        <h1 className="fw-bold display-5">My Favourite Recipes ❤️</h1>
        <p style={{ fontSize: "1.1rem", opacity: 0.95 }}>
          All your saved recipes in one place
        </p>
      </div>

      {/* Recipes Grid */}
      <div className="container">
        <div className="row g-4">
          {favRecipes.length > 0 ? (
            favRecipes.map((recipe) => (
              <div className="col-12 col-sm-6 col-lg-4" key={recipe.id}>
                <div
                  className="card h-100 border-0 shadow-lg recipe-card"
                  style={{
                    borderRadius: "15px",
                    overflow: "hidden",
                    transition: "transform 0.2s ease-in-out",
                    cursor: "pointer",
                  }}
                >
                  {/* Image */}
                  <img
                    src={recipe.image}
                    alt={recipe.name}
                    className="card-img-top img-fluid"
                    style={{
                      height: "250px",
                      objectFit: "cover",
                    }}
                  />

                  {/* Card Body */}
                  <div className="card-body">
                    <h5 className="card-title fw-bold text-truncate">
                      {recipe.name}
                    </h5>
                    <p className="card-text mb-1">
                      ⏱ <strong>{recipe.prepTimeMinutes} min</strong>
                    </p>
                    <p className="mb-2">
                      <span className="badge bg-warning text-dark me-2">
                        {recipe.mealType}
                      </span>
                      <span className="badge bg-danger">{recipe.cuisine}</span>
                    </p>
                    <p className="card-text mb-3">
                      ⭐ {recipe.rating} ({recipe.reviewCount} reviews)
                    </p>

                    <Link to={`/recipes/${recipe.id}`}>
                      <button
                        className="btn w-100 fw-bold mb-2"
                        style={{
                          background: "#ff6347",
                          color: "white",
                          transition: "background 0.3s ease",
                        }}
                        onMouseEnter={(e) =>
                          (e.target.style.background = "#e5533d")
                        }
                        onMouseLeave={(e) =>
                          (e.target.style.background = "#ff6347")
                        }
                      >
                        View Recipe
                      </button>
                    </Link>

                    <button
                      className="btn btn-outline-danger w-100 fw-bold"
                      onClick={() => deleteFn(recipe.id)}
                    >
                      ❌ Remove from Favourites
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-5">
              <h4 className="fw-bold text-muted">
                No favourite recipes yet 😔
              </h4>
            </div>
          )}
        </div>
      </div>

      <Footer />

      <style>
        {`
          .recipe-card:hover {
            transform: translateY(-5px);
          }
        `}
      </style>
    </>
  );
};

export default FavRecipes;
