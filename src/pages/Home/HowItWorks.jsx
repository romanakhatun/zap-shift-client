import BookingIcon from "../../assets/bookingIcon.png";

const howItWorks = [
  {
    title: "Booking Pick & Drop",
    description:
      "From personal packages to business shipments — we deliver on time, every time.",
  },
  {
    title: "Cash On Delivery",
    description:
      "From personal packages to business shipments — we deliver on time, every time.",
  },
  {
    title: "Delivery Hub",
    description:
      "From personal packages to business shipments — we deliver on time, every time.",
  },
  {
    title: "Booking SME & Corporate",
    description:
      "From personal packages to business shipments — we deliver on time, every time.",
  },
];

const HowItWorks = () => {
  return (
    // Main section container using your
    <section className="py-16 px-4 sm:px-6 lg:px-8 mx-auto max-w-7xl">
      <h2 className="section-heading mb-8">How It Works</h2>

      {/* Grid layout for the service cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {howItWorks.map((service, index) => (
          // Individual Card
          <div
            key={index}
            className="px-6 py-8 bg-gray-50 rounded-3xl transition duration-300 hover:scale-102"
          >
            {/* Icon*/}
            <div className="mb-4">
              <img src={BookingIcon} alt="BookingIcon" />
            </div>

            {/* Title */}
            <h3 className="text-xl font-bold mb-2 text-secondary">
              {service.title}
            </h3>

            {/* Description */}
            <p className="text-sm text-base-300 leading-relaxed">
              {service.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;
