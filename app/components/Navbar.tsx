import { Link } from "react-router";

const Navbar = () => {
  return (
    <nav className="bg-white w-full flex items-center justify-start  mx-auto p-4 border-b border-gray-200 ">
      <div className="max-w-7xl w-full mx-auto flex items-center justify-between gap-4">
        <Link to="/">
          <h1 className="text-3xl">
            <span className="text-blue-400">Just </span>Explore
          </h1>
        </Link>
        <div className=" flex items-center text-xl gap-4">
          <Link to="/countries">Countries</Link>
          <Link to="/about">About</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
