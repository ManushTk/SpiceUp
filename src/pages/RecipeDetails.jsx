import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

const RecipeDetails = () => {
  const [recipe, setRecipe] = useState(null);
  const { id } = useParams();

  const getRecipe = async () => {
    try {
      const data = await fetch(`https://dummyjson.com/recipes/${id}`);
      const response = await data.json();
      setRecipe(response);
    } catch (error) {
      console.log("Something went wrong...", error);
    }
  };

  useEffect(() => {
    getRecipe();
  }, [id]);

  if (!recipe) {
    return (
      <div className="text-center my-5">
        <div className="spinner-border text-warning" role="status"></div>
        <p className="mt-3">Loading recipe details...</p>
      </div>
    );
  }

  return (
    <div className="container my-5">
      {/* Back Button */}
      <Link to="/recipes" className="btn btn-outline-danger mb-4">
        ← Back to Recipes
      </Link>

      <div
        className="card border-0 shadow-lg p-4"
        style={{ borderRadius: "15px" }}
      >
        {/* Title */}
        <h1
          className="fw-bold mb-3 text-center"
          style={{ color: "#ff6347" }}
        >
          {recipe.name}
        </h1>

        {/* Image */}
        <img
          src={recipe.image}
          alt={recipe.name}
          className="img-fluid rounded shadow mb-4"
          style={{
            maxHeight: "400px",
            objectFit: "cover",
            borderRadius: "15px",
          }}
        />

        {/* Recipe Details */}
        <div className="row">
          <div className="col-md-6 mb-3">
            <p>
              <strong>🕒 Cook Time:</strong> {recipe.cookTimeMinutes} minutes
            </p>
            <p>
              <strong>🍽 Servings:</strong> {recipe.servings}
            </p>
            <p>
              <strong>🔥 Difficulty:</strong> {recipe.difficulty}
            </p>
          </div>
          <div className="col-md-6 mb-3">
            <p>
              <strong>⚡ Calories per Serving:</strong>{" "}
              {recipe.caloriesPerServing} kcal
            </p>
            <p>
              <strong>🏷 Tags:</strong>{" "}
              {recipe.tags?.map((tag, index) => (
                <span
                  key={index}
                  className="badge bg-warning text-dark me-2"
                >
                  {tag}
                </span>
              ))}
            </p>
          </div>
        </div>

        {/* Ingredients */}
        <div className="mt-4">
          <h4 style={{ color: "#ff6347" }}>🛒 Ingredients</h4>
          <ul className="list-group list-group-flush">
            {recipe.ingredients?.map((ingredient, index) => (
              <li key={index} className="list-group-item">
                {ingredient}
              </li>
            ))}
          </ul>
        </div>

        {/* Instructions */}
        <div className="mt-4">
          <h4 style={{ color: "#ff6347" }}>👨‍🍳 Instructions</h4>
          <ol className="list-group list-group-numbered">
            {recipe.instructions?.map((step, index) => (
              <li
                key={index}
                className="list-group-item"
                style={{ lineHeight: "1.6" }}
              >
                {step}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetails;
