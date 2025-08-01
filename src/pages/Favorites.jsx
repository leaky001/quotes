import React from "react";
import Header from "../components/common/Header";
import Footer from "../components/common/Footer";
import { useQuote } from "../context/QuoteContext";

const Favorites = () => {
  const { favorites, removeFavorite } = useQuote();

  return (
    <>
      <Header />
      <div className="p-6">
        <h2 className="text-2xl font-semibold mb-4">Your Favorite Quotes</h2>
        {favorites.length === 0 ? (
          <p>No favorites yet.</p>
        ) : (
          <div className="space-y-4">
            {favorites.map((quote, index) => (
              <div key={index} className="bg-white p-4 rounded-xl shadow-md">
                <p className="text-violet font-medium">"{quote.text}"</p>
                <p className="text-sm text-gray-500">– {quote.author}</p>
                <button
                  onClick={() => removeFavorite(quote)}
                  className="text-red-500 text-sm mt-2"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </>
  );
};

export default Favorites;
