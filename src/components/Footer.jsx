import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer
      className="text-center text-light p-4 mt-5"
      style={{ backgroundColor: "#ff6347" }}
    >
      <p className="mb-0">
        © {new Date().getFullYear()} SpiceUp | Crafted with ❤️ for food lovers
      </p>
    </footer>
  );
};

export default Footer;
