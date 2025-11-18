import { NavLink, Link } from "react-router";
import { HiOutlineBars3 } from "react-icons/hi2";
import { TfiClose } from "react-icons/tfi";
import LogoImg from "../../assets/full-logo.png";
import { MdArrowOutward } from "react-icons/md";

// Define the navigation items
const navLinks = [
  { name: "Services", path: "/services" },
  { name: "Coverage", path: "/coverage" },
  { name: "About Us", path: "/about-us" },
  { name: "Pricing", path: "/pricing" },
  { name: "Be a Rider", path: "/be-a-rider" },
];
// User Dropdown Links
// const userLinks = [
//   { name: "Add Review", path: "/add-review" },
//   { name: "My Reviews", path: "/my-reviews" },
//   { name: "My Favorites", path: "/my-favorites" },
// ];

const Navbar = () => {
  const drawerId = "mobile-menu-drawer";

  const NavItem = ({ to, children }) => (
    <li>
      <NavLink
        to={to}
        onClick={() => (document.getElementById(drawerId).checked = false)}
        className={({ isActive }) =>
          `text-base font-medium block px-[15px] py-2.3 hover:bg-primary-content rounded-full transition-colors duration-200 ${
            isActive
              ? "bg-primary-content text-primary font-bold"
              : to === "/be-a-rider"
              ? "text-primary"
              : "text-base-300 "
          }`
        }
      >
        {children}
      </NavLink>
    </li>
  );

  return (
    <header className="drawer drawer-start lg:drawer-end bg-white rounded-2xl px-6 py-4">
      <input id={drawerId} type="checkbox" className="drawer-toggle" />

      <div className="drawer-content">
        <div className="sticky top-0 z-40">
          <div className="navbar">
            <div className="navbar-start">
              <div className="order-1 lg:hidden">
                <label htmlFor={drawerId} className="cursor-pointer">
                  <HiOutlineBars3 size={35} />
                </label>
              </div>

              <Link to="/" className="ml-1 lg:ml-0 order-2">
                <img src={LogoImg} alt="" />
              </Link>
            </div>

            {/* Desktop Menu */}
            <div className="navbar-center hidden lg:flex">
              <ul className="menu menu-horizontal gap-2">
                {navLinks.map((link) => (
                  <NavItem key={link.path} to={link.path}>
                    {link.name}
                  </NavItem>
                ))}
              </ul>
            </div>

            <div className="navbar-end flex items-center gap-4">
              {/* Sign In link button */}
              <Link to="/sign-in" className="flex items-center cursor-pointer">
                <span className=" px-8 py-4 rounded-xl text-base-300 text-[20px] font-bold border border-base-100">
                  Sign In
                </span>
              </Link>

              {/* Sign up link button */}
              <Link to="/sign-up" className="flex items-center cursor-pointer">
                <span className="bg-primary-content px-8 py-4 rounded-xl text-neutral text-[20px] font-bold">
                  Sign Up
                </span>
                <span className="bg-neutral p-3 rounded-full">
                  <MdArrowOutward size={32} className="text-primary-content" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="drawer-side z-50">
        <label htmlFor={drawerId} aria-label="close sidebar"></label>

        <ul className="drawer-overlay menu p-4 w-screen md:w-[50vw] min-h-full text-base-content">
          <div className="flex justify-start mb-4">
            <label htmlFor={drawerId} className="btn btn-ghost btn-circle">
              <TfiClose size={25} className="text-black" />
            </label>
          </div>

          {navLinks.map((link) => (
            <NavItem key={`mobile-${link.name}`} to={link.path}>
              {link.name}
            </NavItem>
          ))}
        </ul>
      </div>
    </header>
  );
};

export default Navbar;
