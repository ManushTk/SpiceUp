import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <div
        className="text-center text-light p-5"
        style={{
          background:
            "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('https://images.unsplash.com/photo-1504674900247-0877df9cc836') center/cover no-repeat",
          minHeight: "60vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <h1 className="fw-bold display-4">
          Welcome to <span style={{ color: "#ff6347" }}>SpiceUp</span>
        </h1>
        <p className="lead mb-4">
          Discover mouth-watering recipes from all over the world
        </p>
        <Link to={"/recipes"} className="btn btn-warning btn-lg shadow">
          {" "}
          Browse Recipes 🍲
        </Link>
      </div>

      {/* About Section */}
      <div className="container my-5 text-center">
        <h2 className="fw-bold" style={{ color: "#ff6347" }}>
          Why Choose SpiceUp?
        </h2>
        <p className="text-muted mb-5">
          We bring you tried-and-tested recipes from top chefs and home cooks so
          you can spice up your kitchen life.
        </p>
        <div className="row">
          <div className="col-md-4 mb-4">
            <div className="card border-0 shadow p-3 h-100">
              <h4>🌍 Worldwide Cuisine</h4>
              <p>
                From Italian pasta to Indian curries, explore recipes from every
                corner of the globe.
              </p>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="card border-0 shadow p-3 h-100">
              <h4>👩‍🍳 Easy Instructions</h4>
              <p>Step-by-step guides so even beginners can cook like pros.</p>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="card border-0 shadow p-3 h-100">
              <h4>🍴 Healthy Choices</h4>
              <p>
                Nutrition-focused recipes for a balanced lifestyle without
                sacrificing taste.
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Home;
