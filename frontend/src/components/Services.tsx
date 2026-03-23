const services = [
  {
    number: "01",
    name: "Generic & Branded Medicines",
    description:
      "We offer a wide selection of both generic and branded medicines to suit every budget and need. Our licensed pharmacists ensure that every product meets quality standards, giving you safe and effective options for managing your health.",
  },
  {
    number: "02",
    name: "Medical Supplies & Devices",
    description:
      "From wound care essentials to blood pressure monitors and diabetic supplies, we carry a comprehensive range of medical equipment and consumables to support your everyday health and wellness needs at home or on the go.",
  },
  {
    number: "03",
    name: "Groceries & Daily Essentials",
    description:
      "Beyond medicines, RPh Drughouse also stocks everyday grocery items and household essentials, making us a convenient one-stop shop for your family's daily needs without having to visit multiple stores.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <h2
          data-aos="fade-up"
          className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 text-center leading-tight mb-12"
        >
          Our Drughouse Provides
          <br />
          These Services
        </h2>

        <div className="space-y-3">
          {services.map((service, i) => (
            <div
              key={service.number}
              data-aos="fade-up"
              data-aos-delay={i * 100}
              className="group flex flex-col md:flex-row md:items-center gap-3 md:gap-8 bg-transparent hover:bg-blue-700 rounded-xl px-5 sm:px-8 py-5 md:py-6 transition-colors duration-300 cursor-default border-b border-gray-300 last:border-b-0 hover:border-transparent"
            >
              <div className="flex items-center gap-4 md:contents">
                <span className="text-2xl font-light text-gray-400 group-hover:text-white/70 transition-colors w-10 shrink-0">
                  {service.number}
                </span>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 group-hover:text-white transition-colors md:w-64 md:shrink-0 uppercase tracking-wide leading-snug">
                  {service.name}
                </h3>
              </div>
              <div className="block md:hidden w-full h-px bg-gray-200 group-hover:bg-white/20 transition-colors" />
              <div className="hidden md:block w-px h-12 bg-gray-300 group-hover:bg-white/30 transition-colors shrink-0" />
              <p className="text-gray-500 group-hover:text-white/85 text-sm leading-relaxed transition-colors">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
