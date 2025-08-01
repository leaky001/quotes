import React from "react";

const QuoteCard = ({ quote }) => (
  <div className="bg-white p-6 rounded-2xl shadow-md text-center max-w-xl mx-auto">
    <p className="text-xl font-semibold text-violet mb-2">"{quote.text}"</p>
    <p className="text-sm text-gray-600">– {quote.author}</p>
  </div>
);

export default QuoteCard;
