import { Outlet } from "react-router";
import Navbar from "../pages/shared/Navbar";
import Footer from "../pages/shared/Footer";

const RootLayouts = () => {
  return (
    <>
      <div className="mx-4 xl:mx-auto max-w-7xl py-8">
        <Navbar />
      </div>
      <div className="min-h-screen">
        <Outlet />
      </div>
      <div className="mx-4 xl:mx-auto max-w-7xl py-8">
        <Footer />
      </div>
    </>
  );
};

export default RootLayouts;
