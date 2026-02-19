import Hero from "../components/Hero";
import FeaturedProducts from "../components/FeaturedProducts";

// ✅ PAS de Navbar ni Footer ici — App.jsx les gere deja pour toutes les pages
const Home = () => {
  return (
    <>
      <Hero />
      <FeaturedProducts />
    </>
  );
};

export default Home;