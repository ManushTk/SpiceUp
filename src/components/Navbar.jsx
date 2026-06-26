import React from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();

  const isActive = (path) => {
    if (path === "" && location.pathname === "/") return true;
    return location.pathname.startsWith(`/${path}`) && path !== "";
  };

  return (
    <>
      <nav
        className="navbar navbar-expand-lg shadow-lg fixed-top"
        style={{
          background:
            "linear-gradient(135deg, #DC143C 0%, #B22222 25%, #8B0000 50%, #B22222 75%, #DC143C 100%)",
          backdropFilter: "blur(15px)",
          borderBottom: "3px solid #FF6B6B",
        }}
      >
        <div className="container">
          {/* Brand */}
          <Link
            className="navbar-brand fw-bold fs-2 text-white"
            to="/"
            style={{
              textShadow: "3px 3px 6px rgba(0,0,0,0.5)",
              letterSpacing: "2px",
            }}
          >
            <i
              className="fas fa-pepper-hot me-3 bounce-glow"
              style={{
                color: "#FFD700",
                filter: "drop-shadow(0 0 12px rgba(255, 215, 0, 0.8))",
                fontSize: "2rem",
              }}
            ></i>
            <span
              style={{
                color: "#FFD700",
                textShadow: "0 0 15px rgba(255, 215, 0, 0.6)",
                fontWeight: "900",
              }}
            >
              Spice
            </span>
            <span
              style={{
                color: "#FFFFFF",
                textShadow: "2px 2px 8px rgba(220, 20, 60, 0.8)",
                fontWeight: "700",
              }}
            >
              Up
            </span>
          </Link>

          {/* Mobile Toggle Button */}
          <button
            className="navbar-toggler custom-toggler-red collapsed"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          {/* Navigation Items */}
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              {/* Home */}
              <li className="nav-item mx-2">
                <Link
                  className="nav-link px-4 py-2 rounded-pill fw-bold text-white nav-link-red"
                  to="/"
                  style={{
                    backgroundColor: isActive("")
                      ? "#FFD700"
                      : "rgba(220, 20, 60, 0.3)",
                    color: isActive("") ? "#8B0000" : "#FFFFFF",
                    border: isActive("")
                      ? "3px solid #FF6B6B"
                      : "2px solid rgba(255, 107, 107, 0.4)",
                    textShadow: isActive("")
                      ? "1px 1px 3px rgba(139, 0, 0, 0.5)"
                      : "2px 2px 4px rgba(0,0,0,0.6)",
                    backdropFilter: "blur(10px)",
                    boxShadow: isActive("")
                      ? "0 0 20px rgba(255, 215, 0, 0.6)"
                      : "none",
                  }}
                >
                  <i className="fas fa-home me-2"></i>
                  Home
                </Link>
              </li>

              {/* About */}
              <li className="nav-item mx-2">
                <Link
                  className="nav-link px-4 py-2 rounded-pill fw-bold text-white nav-link-red"
                  to="/about"
                  style={{
                    backgroundColor: isActive("about")
                      ? "#FFD700"
                      : "rgba(220, 20, 60, 0.3)",
                    color: isActive("about") ? "#8B0000" : "#FFFFFF",
                    border: isActive("about")
                      ? "3px solid #FF6B6B"
                      : "2px solid rgba(255, 107, 107, 0.4)",
                    textShadow: isActive("about")
                      ? "1px 1px 3px rgba(139, 0, 0, 0.5)"
                      : "2px 2px 4px rgba(0,0,0,0.6)",
                    backdropFilter: "blur(10px)",
                    boxShadow: isActive("about")
                      ? "0 0 20px rgba(255, 215, 0, 0.6)"
                      : "none",
                  }}
                >
                  <i className="fas fa-info-circle me-2"></i>
                  About
                </Link>
              </li>

              {/* Recipes */}
              <li className="nav-item mx-2">
                <Link
                  className="nav-link px-4 py-2 rounded-pill fw-bold text-white nav-link-red"
                  to="/recipes"
                  style={{
                    backgroundColor: isActive("recipes")
                      ? "#FFD700"
                      : "rgba(220, 20, 60, 0.3)",
                    color: isActive("recipes") ? "#8B0000" : "#FFFFFF",
                    border: isActive("recipes")
                      ? "3px solid #FF6B6B"
                      : "2px solid rgba(255, 107, 107, 0.4)",
                    textShadow: isActive("recipes")
                      ? "1px 1px 3px rgba(139, 0, 0, 0.5)"
                      : "2px 2px 4px rgba(0,0,0,0.6)",
                    backdropFilter: "blur(10px)",
                    boxShadow: isActive("recipes")
                      ? "0 0 20px rgba(255, 215, 0, 0.6)"
                      : "none",
                  }}
                >
                  <i className="fas fa-utensils me-2"></i>
                  Recipes
                </Link>
              </li>

              {/* Favourites */}
              <li className="nav-item mx-2">
                <Link
                  className="nav-link px-4 py-2 rounded-pill fw-bold text-white nav-link-red"
                  to="/favrecipes"
                  style={{
                    backgroundColor: isActive("favrecipes")
                      ? "#FFD700"
                      : "rgba(220, 20, 60, 0.3)",
                    color: isActive("favrecipes") ? "#8B0000" : "#FFFFFF",
                    border: isActive("favrecipes")
                      ? "3px solid #FF6B6B"
                      : "2px solid rgba(255, 107, 107, 0.4)",
                    textShadow: isActive("favrecipes")
                      ? "1px 1px 3px rgba(139, 0, 0, 0.5)"
                      : "2px 2px 4px rgba(0,0,0,0.6)",
                    backdropFilter: "blur(10px)",
                    boxShadow: isActive("favrecipes")
                      ? "0 0 20px rgba(255, 215, 0, 0.6)"
                      : "none",
                  }}
                >
                  <i className="fas fa-heart me-2"></i>
                  Favourites
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <style jsx>{`
        @keyframes bounceGlow {
          0%,
          20%,
          50%,
          80%,
          100% {
            transform: translateY(0) scale(1);
            filter: drop-shadow(0 0 12px rgba(255, 215, 0, 0.8));
          }
          40% {
            transform: translateY(-10px) scale(1.1);
            filter: drop-shadow(0 0 20px rgba(255, 215, 0, 1));
          }
          60% {
            transform: translateY(-5px) scale(1.05);
            filter: drop-shadow(0 0 16px rgba(255, 215, 0, 0.9));
          }
        }

        .bounce-glow {
          animation: bounceGlow 2.5s infinite;
        }

        .nav-link-red {
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          overflow: hidden;
        }

        .nav-link-red::before {
          content: "";
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 215, 0, 0.4),
            transparent
          );
          transition: left 0.5s;
        }

        .nav-link-red:hover::before {
          left: 100%;
        }

        .nav-link-red:hover {
          transform: translateY(-4px) scale(1.08);
          background: linear-gradient(45deg, #ffd700, #ffa500) !important;
          color: #8b0000 !important;
          text-shadow: 1px 1px 3px rgba(139, 0, 0, 0.5) !important;
          border: 3px solid #ff1493 !important;
          box-shadow: 0 12px 30px rgba(255, 20, 147, 0.6),
            0 0 25px rgba(255, 215, 0, 0.8) !important;
        }

        .search-btn-red {
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          overflow: hidden;
        }

        .search-btn-red::before {
          content: "";
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 20, 147, 0.4),
            transparent
          );
          transition: left 0.5s;
        }

        .search-btn-red:hover::before {
          left: 100%;
        }

        .search-btn-red:hover {
          transform: translateY(-4px) scale(1.1);
          background: linear-gradient(45deg, #ff1493, #ffd700) !important;
          border: 3px solid #dc143c !important;
          box-shadow: 0 12px 35px rgba(220, 20, 60, 0.7),
            0 0 30px rgba(255, 20, 147, 0.8) !important;
          color: #ffffff !important;
          text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.6) !important;
        }

        .navbar-brand {
          transition: all 0.4s ease;
        }

        .navbar-brand:hover {
          transform: scale(1.15);
          filter: drop-shadow(0 0 25px rgba(255, 215, 0, 1))
            drop-shadow(0 0 35px rgba(220, 20, 60, 0.8));
        }

        .custom-toggler-red {
          width: 35px;
          height: 35px;
          position: relative;
          border: none;
          background: transparent;
          cursor: pointer;
        }

        .custom-toggler-red span {
          display: block;
          position: absolute;
          height: 4px;
          width: 100%;
          background: linear-gradient(45deg, #ffd700, #ff1493);
          border-radius: 4px;
          opacity: 1;
          left: 0;
          transform: rotate(0deg);
          transition: 0.3s ease-in-out;
          box-shadow: 0 0 8px rgba(255, 215, 0, 0.6);
        }

        .custom-toggler-red.collapsed span:nth-child(1) {
          top: 8px;
          transform: rotate(0deg);
        }

        .custom-toggler-red.collapsed span:nth-child(2) {
          top: 16px;
          opacity: 1;
          left: 0;
        }

        .custom-toggler-red.collapsed span:nth-child(3) {
          top: 24px;
          transform: rotate(0deg);
        }

        .custom-toggler-red span:nth-child(1) {
          top: 8px;
        }

        .custom-toggler-red span:nth-child(2) {
          top: 16px;
        }

        .custom-toggler-red span:nth-child(3) {
          top: 24px;
        }

        .custom-toggler-red:not(.collapsed) span:nth-child(1) {
          top: 16px;
          transform: rotate(135deg);
        }

        .custom-toggler-red:not(.collapsed) span:nth-child(2) {
          opacity: 0;
          left: -60px;
        }

        .custom-toggler-red:not(.collapsed) span:nth-child(3) {
          top: 16px;
          transform: rotate(-135deg);
        }

        @media (max-width: 991px) {
          .nav-item {
            margin: 0.6rem 0;
          }

          .d-flex.ms-3 {
            margin-top: 1.5rem !important;
            margin-left: 0 !important;
          }

          .navbar-brand {
            font-size: 1.6rem !important;
          }
        }

        /* Enhanced Glassmorphism */
        .navbar {
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 3px solid rgba(255, 107, 107, 0.8);
          box-shadow: 0 8px 32px rgba(220, 20, 60, 0.3);
        }

        /* Pulse animation for the entire navbar */
        @keyframes pulseRed {
          0% {
            box-shadow: 0 8px 32px rgba(220, 20, 60, 0.3);
          }
          50% {
            box-shadow: 0 8px 32px rgba(220, 20, 60, 0.6);
          }
          100% {
            box-shadow: 0 8px 32px rgba(220, 20, 60, 0.3);
          }
        }

        .navbar {
          animation: pulseRed 3s infinite;
        }
      `}</style>
    </>
  );
};

export default Navbar;
