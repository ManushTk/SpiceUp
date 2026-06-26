import React, { useEffect, useState, useRef } from "react";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";

const Recipes = () => {
  const [recipes, setRecipes] = useState([]);
  const [favourites, setFavourites] = useState(() => {
    // Load favourites from localStorage
    const saved = localStorage.getItem("favourites");
    return saved ? JSON.parse(saved) : [];
  });

  const sortRef = useRef("default"); 
  const searchRef = useRef("");      

  const getrecipes = async () => {
    try {
      const data = await fetch("https://dummyjson.com/recipes");
      const response = await data.json();
      setRecipes(response.recipes);
    } catch (error) {
      console.log("Something went wrong...", error);
    }
  };

  useEffect(() => {
    getrecipes();
  }, []);

  // Save favourites to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("favourites", JSON.stringify(favourites));
  }, [favourites]);

  if (!recipes.length) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <h1 className="fw-bold" style={{ color: "#ff6347", fontSize: "2rem" }}>
          Loading recipes...
        </h1>
      </div>
    );
  }

  // Sort logic
  const sortedRecipes = [...recipes].sort((a, b) => {
    if (sortRef.current === "asc") {
      return a.prepTimeMinutes - b.prepTimeMinutes;
    } else if (sortRef.current === "desc") {
      return b.prepTimeMinutes - a.prepTimeMinutes;
    }
    return 0;
  });

  // Search filter
  const filteredRecipes = sortedRecipes.filter((recipe) =>
    recipe.name.toLowerCase().includes(searchRef.current.toLowerCase())
  );

  const handleSortChange = (e) => {
    sortRef.current = e.target.value;
    setRecipes((prev) => [...prev]);
  };

  const handleSearchChange = (e) => {
    searchRef.current = e.target.value;
    setRecipes((prev) => [...prev]);
  };

  // Toggle favourite
  const toggleFavourite = (recipeId) => {
    setFavourites((prev) =>
      prev.includes(recipeId)
        ? prev.filter((id) => id !== recipeId)
        : [...prev, recipeId]
    );
  };

  return (
    <>
      <Navbar />

      {/* Heading Section */}
      <div
        className="text-center py-5 mb-4"
        style={{
          background: "linear-gradient(90deg, #fbb69dff, #ff6347)",
          color: "white",
          boxShadow: "0px 4px 10px rgba(0,0,0,0.1)",
        }}
      >
        <h1 className="fw-bold display-5">Start making your favourite dish 🍽️</h1>
        <p style={{ fontSize: "1.1rem", opacity: 0.95 }}>
          Explore recipes from around the world
        </p>
      </div>

      {/* Search + Sort Section */}
      <div className="container mb-4">
        <div className="d-flex flex-column flex-md-row justify-content-between gap-2">
          <input
            type="text"
            className="form-control shadow-sm"
            placeholder="Search recipe by name..."
            style={{ borderRadius: "10px" }}
            onChange={handleSearchChange}
          />
          <select
            className="form-select w-auto shadow-sm"
            style={{ borderRadius: "10px" }}
            onChange={handleSortChange}
            defaultValue="default"
          >
            <option value="default">Sort by Cook Time</option>
            <option value="asc">Shortest First</option>
            <option value="desc">Longest First</option>
          </select>
        </div>
      </div>

      {/* Recipes Grid */}
      <div className="container">
        <div className="row g-4">
          {filteredRecipes.length > 0 ? (
            filteredRecipes.map((recipe) => (
              <div className="col-12 col-sm-6 col-lg-4" key={recipe.id}>
                <div
                  className="card h-100 border-0 shadow-lg recipe-card"
                  style={{
                    borderRadius: "15px",
                    overflow: "hidden",
                    transition: "transform 0.2s ease-in-out",
                    cursor: "pointer",
                    position: "relative",
                  }}
                >
                  {/* Favourite Button */}
                  <button
                    onClick={() => toggleFavourite(recipe.id)}
                    className="btn p-0 border-0"
                    style={{
                      position: "absolute",
                      top: "10px",
                      right: "10px",
                      fontSize: "1.5rem",
                      color: favourites.includes(recipe.id) ? "red" : "grey",
                      background: "transparent",
                    }}
                  >
                    ♥
                  </button>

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

                    <Link to={`${recipe.id}`}>
                      <button
                        className="btn w-100 fw-bold"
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
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-5">
              <h4 className="fw-bold text-muted">No recipes found 😔</h4>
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

export default Recipes;
