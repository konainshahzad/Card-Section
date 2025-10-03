import React from "react";
import { Routes, Route } from "react-router-dom";
import Products from "./components/products/Product";
import ProductDetail from "./components/productDetails/ProductDetails";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Products />} />
      <Route path="/product/:id" element={<ProductDetail />} />
    </Routes>
  );
}

export default App;