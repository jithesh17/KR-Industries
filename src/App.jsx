import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Products from "./pages/Products";
import Trading from "./pages/Trading";
import Gallery from "./pages/Gallery";
import Infrastructure from "./pages/Infrastructure";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/products" element={<Products />} />
        <Route path="/trading" element={<Trading />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/infrastructure" element={<Infrastructure />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
