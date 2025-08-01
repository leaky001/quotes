import React, { createContext, useContext, useState, useEffect } from "react";
import { getRandomQuote } from "../utils/randomQuote";
import { loadFavorites, saveFavorites } from "../utils/saveToLocalStorage";

const QuoteContext = createContext();

export const QuoteProvider = ({ children }) => {
  const [quote, setQuote] = useState(getRandomQuote());
  const [favorites, setFavorites] = useState(loadFavorites());

  const loadNewQuote = () => setQuote(getRandomQuote());

  const addFavorite = (q) => {
    const updated = [...favorites, q];
    setFavorites(updated);
    saveFavorites(updated);
  };

  const removeFavorite = (q) => {
    const updated = favorites.filter((item) => item.text !== q.text);
    setFavorites(updated);
    saveFavorites(updated);
  };

  return (
    <QuoteContext.Provider
      value={{ quote, loadNewQuote, addFavorite, removeFavorite, favorites }}
    >
      {children}
    </QuoteContext.Provider>
  );
};

export const useQuote = () => useContext(QuoteContext);
