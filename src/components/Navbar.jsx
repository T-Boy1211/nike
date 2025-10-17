import { Link } from "react-router-dom";
import OGO_NIKE from "../assets/ogo_nike.png";

const Navbar = () => {
  return (
    <>
      <div className="flex space-x-2 justify-end my-2 mx-12 font-sans-serif text-sm font-medium">
        <Link className="cursor-pointer hover:bg-gray-300 hover:bg-clip-text hover:text-transparent">
          Find a Store
        </Link>
        <p className="font-extralight">|</p>
        <Link className="cursor-pointer hover:bg-gray-300 hover:bg-clip-text hover:text-transparent">
          Help
        </Link>
        <p className="font-extralight">|</p>
        <Link className="cursor-pointer hover:bg-gray-300 hover:bg-clip-text hover:text-transparent">
          Join Us
        </Link>
        <p className="font-extralight">|</p>
        <Link to="/signin" className="cursor-pointer hover:bg-gray-300 hover:bg-clip-text hover:text-transparent">
          Sign In
        </Link>
      </div>
      <nav className="bg-gray-950 p-6">
        <Link className="absolute">
          <img
            src={OGO_NIKE}
            alt="Nike Logo"
            className="h-15 w-30"
          />
        </Link>
        <ul className="flex justify-center space-x-5 font-bold font-sans-serif">
          <li>
            <Link className="hover:underline hover:underline-offset-8 decoration-stone-600 decoration-2 text-white">
              Find a Store
            </Link>
          </li>
          <li>
            <Link className="hover:underline hover:underline-offset-8 decoration-stone-500 decoration-2 text-white">
              About Us
            </Link>
          </li>
        </ul>
      </nav>
    </>
  );
};

export default Navbar;
