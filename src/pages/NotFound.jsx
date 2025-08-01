import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => (
  <div className="min-h-screen flex flex-col items-center justify-center text-center bg-magnolia">
    <h1 className="text-5xl text-violet font-bold">404</h1>
    <p className="mb-4 text-gray-600">Page not found.</p>
    <Link to="/" className="text-brightLavender underline">Go Home</Link>
  </div>
);

export default NotFound;
