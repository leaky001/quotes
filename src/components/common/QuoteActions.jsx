import React from "react";
import Button from "./Button";
import { toast } from "react-toastify";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { useQuote } from "../../context/QuoteContext";

const QuoteActions = () => {
  const { quote, loadNewQuote, addFavorite } = useQuote();

  const copyQuote = () => {
    navigator.clipboard.writeText(`"${quote.text}" – ${quote.author}`);
    toast.success("Quote copied!");
  };

  const downloadImage = () => {
    html2canvas(document.querySelector("#quoteCard")).then((canvas) => {
      const link = document.createElement("a");
      link.download = "quote.png";
      link.href = canvas.toDataURL();
      link.click();
    });
  };

  const downloadPDF = () => {
    const doc = new jsPDF();
    doc.text(`"${quote.text}"\n– ${quote.author}`, 10, 20);
    doc.save("quote.pdf");
  };

  return (
    <div className="flex gap-4 justify-center mt-4 flex-wrap">
      <Button onClick={loadNewQuote}>New Quote</Button>
      <Button onClick={copyQuote}>Copy</Button>
      <Button onClick={downloadImage}>Download PNG</Button>
      <Button onClick={downloadPDF}>Download PDF</Button>
      <Button onClick={() => addFavorite(quote)}>Add to Favorites</Button>
    </div>
  );
};

export default QuoteActions;
