import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import Chelout from "./pages/Chelout";
import Hero from "./components/Hero";
import Card from "./components/Card";
import Footer from "./components/Footer";

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <Card />
            </>
          }
        />
        <Route path="/Chelout" element={<Chelout />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
