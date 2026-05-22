
import { Routes, Route } from "react-router-dom";
import Home from './pages/Home';
import Models from "./pages/Models";
import Car from "./pages/Car";
import Offers from "./pages/Offers";
import Servis from "./pages/Servis";
import Contact from "./pages/Contact";

function App() {
  return (
   

<Routes>
    <Route path="/" element={<Home/>} />
    <Route path="/models" element={<Models/>} />
    <Route path="/cars" element={<Car/>} />
    <Route path="/offers" element={<Offers/>} />
    <Route path="/services" element={<Servis/>} />
    <Route path="/contact" element={<Contact/>} />
    </Routes>        
  
  )
}

export default App