import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/home/Home";
import PartnersPage from "./pages/partners/PartnersPage";
import About from "./pages/About";
import Contact from "./pages/Contact";
import AboutPresident from "./pages/AboutPresident";
import Cop31 from "./pages/Cop31";
import Logomuz from "./pages/Logomuz";
import PartnerDetailsPage from "./pages/partners/PartnerDetailsPage";
import TestPage from "./test/TestPage";


export default function App() {
  return (
    <Router>
      <Routes>

      <Route path="/" element={<Home />} />
      <Route path="/cop31" element={<Cop31 />} />
        <Route path="/baskan-hakkinda" element={<AboutPresident />} />
         <Route path="/baskan" element={<AboutPresident />} />

        <Route path="/yesil-isyerleri" element={<PartnersPage />} />
        <Route path="/isyerleri" element={<PartnersPage />} />

        <Route path="/detay/:id" element={<PartnerDetailsPage />} />

     
        <Route path="/hakkimizda" element={<About />} />
        <Route path="/basvuru-sartlari" element={<About />} />
        <Route path="/yesil-isyeri-nedir" element={<About />} />

        <Route path="/iletisim" element={<Contact />} />
        <Route path="/logomuz" element={<Logomuz />} />

        <Route path="/test" component={TestPage} />
      </Routes>
    </Router>
  );
}
