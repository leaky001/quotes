import React from "react";
import { Routes, Route } from "react-router-dom";
import Landing from "../pages/Landing";
import Quotes from "../pages/Quotes";
import Favorites from "../pages/Favorites";
import NotFound from "../pages/NotFound";

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Landing />} />
    <Route path="/quotes" element={<Quotes />} />
    <Route path="/favorites" element={<Favorites />} />
    <Route path="*" element={<NotFound />} />
  </Routes>
);

export default AppRoutes;
