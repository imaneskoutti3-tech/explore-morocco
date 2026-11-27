import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Users from "./pages/Users";
import Fetch from "./pages/Fetch";
import Blog from "./pages/Blog";
import SingleBlog from "./pages/SingleBlog";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/Users" element={<Users />} />
        <Route path="/Fetch" element={<Fetch />} />
        <Route path="/Blog" element={<Blog />} />
        <Route path="/blog/:id" element={<SingleBlog />} />
        
      </Routes>


      <Footer />
    </BrowserRouter>
  );
}

export default App;