import { Routes, Route } from "react-router"
import HomePage from "./pages/HomePage"
import Recipes from "./pages/Recipes"
import Navbar from "./components/Navbar"
import PageNotFound from "./pages/PageNotFound"
import Footer from "./components/Footer"

function App() {

  return (
    <div className="app-container">
      <Navbar />

      <main className="main-content"> 
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/recipes" element={<Recipes />} />
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </main>

      <Footer />
    </div>
    )
}

export default App