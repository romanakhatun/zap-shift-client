import ServiceIcon from "../../assets/service.png";

// Dummy data for services
const services = [
  {
    icon: <img src={ServiceIcon} alt="Express Delivery Icon" />,
    title: "Express & Standard Delivery",
    description:
      "Various parcels take 24-72 hours in Dhaka, Chittagong, Sylhet, Khulna and Rajshahi. Urgent delivery within 24 or 12-14 or 4-6 hours from get-up-to-drop-off.",
  },
  {
    icon: <img src={ServiceIcon} alt="Nationwide Delivery Icon" />,
    title: "Nationwide Delivery",
    description:
      "We deliver parcels nationwide with home delivery & district sourcing, your products reach customers within 48-72 hours.",
  },
  {
    icon: <img src={ServiceIcon} alt="Fulfillment Solution Icon" />,
    title: "Fulfillment Solution",
    description:
      "We also offer customized services with inventory management support, order-wise processing, packaging and other value support.",
  },
  {
    icon: <img src={ServiceIcon} alt="Cash On Home Delivery Icon" />,
    title: "Cash On Home Delivery",
    description:
      "100% cash on delivery anywhere in Bangladesh with guaranteed safety of your product.",
  },
  {
    icon: <img src={ServiceIcon} alt="Corporate Service Icon" />,
    title: "Corporate Service / Contract In Logistics",
    description:
      "Customized suggestions when a suitable warehouse and inventory management support.",
  },
  {
    icon: <img src={ServiceIcon} alt="Parcel Return Icon" />,
    title: "Parcel Return",
    description:
      "Through our reverse logistics facility we allow our customers to return or exchange their products with a hassle-free, minimum return.",
  },
];

const OurServices = () => {
  return (
    <section className="bg-secondary text-base-content py-16 px-4 sm:px-6 lg:px-8 rounded-4xl shadow-lg mx-4 xl:mx-auto max-w-7xl">
      <div className="max-w-4xl mx-auto text-center mb-12">
        <h2 className="text-4xl font-extrabold text-base-100 mb-4">
          Our Services
        </h2>
        <p className="text-base-100 opacity-90 text-lg">
          Enjoy fast, reliable parcel delivery with real-time tracking and
          pre-home. From personal packages to business shipments — we deliver on
          time, every time.
        </p>
      </div>

      {/* Grid for service cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service, index) => (
          <div
            key={index}
            className="p-6 rounded-3xl shadow-md flex flex-col items-center text-center bg-base-100 text-neutral
              hover:bg-primary-content hover:text-neutral transition duration-300"
          >
            <div className="mb-4 bg-[linear-gradient(180deg,#EEEDFC,#EEEDFC00)] p-6 rounded-full">
              {service.icon}
            </div>
            <h3 className="text-[24px] text-secondary font-bold my-4">
              {service.title}
            </h3>
            <p className="text-base font-medium leading-relaxed text-base-300">
              {service.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default OurServices;
