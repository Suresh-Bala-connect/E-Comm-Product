
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Projects/Home";
import Fruits from "./Projects/Fruits";
import Vegtable from "./Projects/Vegtable";
import Meat from "./Projects/Meat";
import Contact from "./Projects/Contact";
import Nav_bar from "./Projects/Nav_bar";
import Customer_review from "./Projects/Customer_review";
import AddToCart from "./Projects/AddToCart";


function App() {
  return (
    <div className="App">
      <Router>
        <Nav_bar />
        <Routes>
          {/* Home Page */}
          <Route path="/" element={<Home />} />

          {/* Fruits Page */}
          <Route path="/Fruits" element={<Fruits />} />

          {/* Meat Page */}
          <Route path="/Meat" element={<Meat />} />

          {/* Vegtable Page */}
          <Route path="/Vegtable" element={<Vegtable />} />
          <Route path="/Customer_review" element={<Customer_review />} />
          {/* Vegtable Page */}
          <Route path="/Contact" element={<Contact />} />
          {/* Vegtable Page */}
          <Route path="/AddToCart" element={<AddToCart />} />

        </Routes>
      </Router>

    </div>
  );
}

export default App;