import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const Landing = () => (
  <motion.div
    initial={{ opacity: 0, y: -50 }}
    animate={{ opacity: 1, y: 0 }}
    className="flex flex-col justify-center items-center text-center min-h-screen bg-gradient-to-br from-brightLavender via-magnolia to-deepViolet px-6"
  >
    <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Welcome to QuoteSpark</h1>
    <p className="text-lg text-white mb-8 max-w-xl">
      Get inspired every day with curated motivational and timeless quotes.
    </p>
    <Link to="/quotes" className="bg-white text-violet px-6 py-3 rounded-full hover:scale-105 transition">
      Explore Quotes
    </Link>

    <div className="mt-16 grid md:grid-cols-3 gap-6 text-left text-white">
      <div>
        <h3 className="font-bold text-xl">🔥 Daily Random Quote</h3>
        <p>Receive a refreshing quote every time you visit.</p>
      </div>
      <div>
        <h3 className="font-bold text-xl">❤️ Save Favorites</h3>
        <p>Bookmark the quotes that resonate with you most.</p>
      </div>
      <div>
        <h3 className="font-bold text-xl">⬇️ Export Quotes</h3>
        <p>Download quotes as PNG or PDF to share and keep offline.</p>
      </div>
    </div>
  </motion.div>
);

export default Landing;
