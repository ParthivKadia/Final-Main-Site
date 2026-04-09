import { motion } from "framer-motion";

const services = [
  {
    title: "Store Builder",
    description: "Launch your own digital storefront in minutes.",
    image: "assets/Store.png",
  },
  {
    title: "Product Management",
    description: "Organize and manage your products easily.",
    image: "assets/ProductMg.png",
  },
  {
    title: "Sales Analytics",
    description: "Track store performance with powerful insights.",
    image: "assets/SalesAnal.png",
  },
  {
    title: "Secure Payments",
    description: "Accept payments from multiple providers.",
    image: "assets/Payments.png",
  },
  {
    title: "Delivery & Fulfillment",
    description: "Manage shipping and order deliveries.",
    image: "assets/Delivery.png",
  },
  {
    title: "Customer Growth",
    description: "Reach more customers and grow your brand.",
    image: "assets/Audience.png",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-24 bg-transparent">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-extrabold text-black">
            A Complete Platform to Build, Sell & Grow
          </h2>

          <p className="mt-6 text-lg text-wgite max-w-2xl mx-auto">
            Everything you need to launch, manage, and grow your online
            storefront with Storly.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
              className="group p-8 rounded-2xl border border-gray-200 bg-white shadow-sm hover:shadow-2xl hover:border-purple-300 transition duration-300"
            >
              <div className="mb-6 flex justify-center">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-28 group-hover:scale-110 transition duration-300"
                />
              </div>

              <h3 className="text-xl font-semibold text-center mb-3 text-black">
                {service.title}
              </h3>

              <p className="text-sm text-black text-center">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
