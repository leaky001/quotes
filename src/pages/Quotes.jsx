import React from "react";
import { motion } from "framer-motion";
import Header from "../components/common/Header";
import QuoteCard from "../components/common/QuoteCard";
import QuoteActions from "../components/common/QuoteActions";
import { useQuote } from "../context/QuoteContext";
import Footer from "../components/common/Footer";

const Quotes = () => {
  const { quote } = useQuote();

  return (
    <>
      <Header />
      <motion.div
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        className="p-6 flex flex-col items-center"
      >
        <div id="quoteCard">
          <QuoteCard quote={quote} />
        </div>
        <QuoteActions />
      </motion.div>
      <Footer />
    </>
  );
};

export default Quotes;
