import React from "react";
import { Link } from "react-router-dom";

const Header = () => (
  <header className="p-4 bg-gradient-to-r from-brightLavender to-violet text-white flex justify-between items-center">
    <h1 className="text-2xl font-bold">QuoteSpark</h1>
    <nav className="space-x-4">
      <Link to="/">Home</Link>
      <Link to="/quotes">Quotes</Link>
      <Link to="/favorites">Favorites</Link>
    </nav>
  </header>
);

export default Header;
