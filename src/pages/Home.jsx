import Nike1 from "../assets/nike_1.jpg";
import Nike3 from "../assets/nike_3.jpg";
import Nike4 from "../assets/nike_4.jpg";
import Nike5 from "../assets/nike_5.jpg";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";
// import ProductCard from "../components/ProductCard";

const Product = () => {
  // const products = [];
  return (
    <>
      <Navbar />
      <div className="h-15"></div>
      <div className="px-12 flex flex-col">
        <div className="flex flex-col items-center justify-center text-spacing-0">
          <Link>
            <img src={Nike1} alt="Nike 1" />
          </Link>
          <h1 className="text-7xl font-extrabold font-sans-serif text-center text-black mt-8 uppercase">
            find your perfect running shoe
          </h1>
          <h1 className="text-7xl font-extrabold font-sans-serif text-center text-white uppercase"></h1>
          <Link className="mt-8 bg-black hover:bg-gray-500 py-1 px-3 text-white rounded-3xl">
            Find a Store
          </Link>
        </div>
        <div className="mt-20 bg-cover">
          <Link>
            <img src={Nike3} alt="Nike 3" className="absolute" />
          </Link>
          <h1 className="relative font-sans-serif text-7xl font-extrabold p-10 space-y-0 uppercase">
            discover the evolution of air
          </h1>
          <Link className="relative bg-black ml-8 hover:bg-gray-500 py-2 px-8 text-white mt-[-60] rounded-3xl">
            Find a Store
          </Link>
        </div>
        <div className="flex justify-between mt-130 space-x-3">
          <div>
            <Link>
              <img src={Nike4} alt="Nike 4" className="h-200 w-280" />
            </Link>
            <h2 className="font-bold text-2xl pt-10">
              Flexible Trainning Plans Tailored to You
            </h2>
            <p className="pt-3 font-sans-serif pr-5">
              With NTC, you get access to over 190 free workouts across
              strenght, endurance, yoga and mobility.
            </p>
            <div className="mt-10 flex-justify-between space-x-5">
              <Link className="bg-gray-950 rounded-3xl text-stone-500 px-3 py-2">Download iOS</Link>
              <Link className="border border-dotted rounded-3xl px-3 py-2">Download Android</Link>
            </div>
          </div>
          <div>
            <Link>
              <img src={Nike5} alt="Nike 5" className="h-200 w-280" />
            </Link>
            <h2 className="font-bold text-2xl pt-10">For Every Run</h2>
            <p className="pt-5 font-sans-serif">
              The Nike Run Club givess you the guidance, inspiration and
              innovation you need to become a better athlete. Join us to rach
              your goal sand have fun along the way.
            </p>
            <div className="mt-10 flex-justify-between space-x-5">
              <Link className="bg-gray-950 text-stone-500 rounded-3xl px-3 py-2">Download iOS</Link>
              <Link className="border border-dotted rounded-3xl px-3 py-2">Download Android</Link>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Product;
