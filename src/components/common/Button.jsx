import React from "react";

const Button = ({ onClick, children }) => (
  <button
    onClick={onClick}
    className="px-4 py-2 rounded-xl bg-gradient-to-br from-brightLavender to-lavenderIndigo text-white hover:scale-105 transition-all"
  >
    {children}
  </button>
);

export default Button;
