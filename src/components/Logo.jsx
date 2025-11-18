import logo from "../assets/logo.png";

const Logo = () => {
  return (
    <div className="flex items-end">
      <img src={logo} alt="Logo img" />
      <h1 className="-ms-3 -mb-1.5 text-base-content text-3xl font-extrabold text-white">
        ZapShift
      </h1>
    </div>
  );
};

export default Logo;
