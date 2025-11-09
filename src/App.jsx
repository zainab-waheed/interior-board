// src/App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Services from "./pages/Services";
import Gallery from "./pages/Gallery";
import MyBoard from "./pages/MyBoard";
import Contact from "./pages/Contact";
import Login from "./pages/Login";

function App() {
  // ✅ Board images state (shared between Gallery & MyBoard)
  const [boardImages, setBoardImages] = useState([]);

  // 🟢 Add image to board
  const handleAddImageToBoard = (image) => {
    setBoardImages((prev) => {
      // Prevent duplicates
      if (prev.some((item) => item.id === image.id)) return prev;
      return [...prev, image];
    });
  };

  // 🔴 Remove image from board
  const handleRemoveImageFromBoard = (imageId) => {
    setBoardImages((prev) => prev.filter((img) => img.id !== imageId));
  };

  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />

        {/* Gallery ko props dena */}
        <Route
          path="/gallery"
          element={
            <Gallery
              onAddImageToBoard={handleAddImageToBoard}
              boardImages={boardImages}
            />
          }
        />

        {/* MyBoard ko props dena */}
        <Route
          path="/myboard"
          element={
            <MyBoard
              boardImages={boardImages}
              onRemoveImageFromBoard={handleRemoveImageFromBoard}
            />
          }
        />

        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
