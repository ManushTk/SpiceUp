import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const About = () => {
  return (
    <div>
      <Navbar />

      {/* Header */}
      <div
        className="text-light text-center p-5"
        style={{
          background:
            "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1551218808-94e220e084d2') center/cover no-repeat",
        }}
      >
        <h1 className="fw-bold display-4">
          About <span style={{ color: "#e63946" }}>SpiceUp</span>
        </h1>
        <p className="lead">
          Serving delicious recipes from around the globe, straight to your
          kitchen.
        </p>
        <Link
          to="/"
          className="btn btn-danger px-4 py-2 mt-3"
          style={{ borderRadius: "30px" }}
        >
          ⬅ Back to Home
        </Link>
      </div>

      {/* About Content */}
      <div className="container my-5 text-center">
        <h2 className="fw-bold" style={{ color: "#e63946" }}>
          Who We Are
        </h2>
        <p className="text-muted mb-5">
          SpiceUp was created with a simple goal — to make cooking fun, easy,
          and exciting for everyone. From traditional family recipes to modern
          twists, we bring you a world of flavors in one place.
        </p>
        <div className="row">
          <div className="col-md-4 mb-4">
            <div className="card border-0 shadow-lg p-4 h-100">
              <h4>🍽 Our Mission</h4>
              <p>
                To inspire home cooks and food lovers by sharing easy-to-follow
                recipes from across cultures.
              </p>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="card border-0 shadow-lg p-4 h-100">
              <h4>🌍 Global Taste</h4>
              <p>
                We believe in connecting people through the universal language
                of food.
              </p>
            </div>
          </div>
          <div className="col-md-4 mb-4">
            <div className="card border-0 shadow-lg p-4 h-100">
              <h4>👩‍🍳 For Everyone</h4>
              <p>
                Whether you're a beginner or a master chef, our recipes are made
                for all skill levels.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div
        className="text-center text-light p-5"
        style={{ backgroundColor: "#e63946" }}
      >
        <h2>Ready to Spice Up Your Kitchen?</h2>
        <p className="mb-4">
          Explore hundreds of delicious recipes and start your cooking journey
          today.
        </p>
        <Link
          to="/recipes"
          className="btn btn-light btn-lg px-4"
          style={{ borderRadius: "30px" }}
        >
          Browse Recipes 🍲
        </Link>
      </div>

      <Footer />

      {/* Extra Styling */}
      <style>{`
        .card {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .card:hover {
          transform: translateY(-8px);
          box-shadow: 0 12px 24px rgba(0,0,0,0.15);
        }
      `}</style>
    </div>
  );
};

export default About;
