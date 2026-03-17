import { Link } from 'react-router-dom';
import Image from '../assets/beach.png';

const Hero = () => {
  return (
    <section
      className="relative w-full h-[500px] bg-gray-100 flex items-center bg-cover bg-right md:bg-center bg-no-repeat mb-1"
      style={{ backgroundImage: `url(${Image})` }}
    >
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-lg px-2 m-2">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
            New Arrivals For Summer
          </h1>
          <p className="text-lg text-slate-600 mb-8">
            High quality materials and trendy designs.
          </p>
          <Link to="/products">
            <button className="bg-[#005c8e] hover:bg-[#004a73] text-white font-semibold py-3 px-10 rounded-sm transition duration-300">
              Shop Now
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;