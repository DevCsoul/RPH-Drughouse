export default function About() {
  return (
    <section id="about" className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <h2
          data-aos="fade-up"
          className="text-5xl md:text-6xl font-black text-gray-900 leading-tight mb-10"
        >
          About
          <br />
          RPh Drughouse<span className="text-green-500">.</span>
        </h2>

        {/* History Paragraphs */}
        <div className="max-w-3xl space-y-5 text-gray-700 text-sm md:text-base leading-relaxed mb-16">
          <p data-aos="fade-up" data-aos-delay="100">
            Established on July 30, 2021, during the height of the pandemic,
            with a mission to provide accessible and reliable pharmaceutical
            care to the community. Amid uncertainty, it became a trusted place
            of comfort and support ensuring essential medicines and health
            services remained within reach when they were needed most.
          </p>
          <p data-aos="fade-up" data-aos-delay="200">
            Driven by its commitment to serve, RPh Drughouse expanded the
            following year. On December 26, 2022, it opened its second branch at
            the corner of Salazar and Justice Romualdez Street, Tacloban City,
            further extending its care to more families. Growth continued with
            the opening of its third branch on November 15, 2023, in Brgy.
            Nalibunan, Abuyog, Leyte, marking another milestone in its journey.
          </p>
          <p data-aos="fade-up" data-aos-delay="300">
            Today, RPh Drughouse continues to grow and reach more communities.
            With the launch of its franchising opportunities, it is ready to
            bring quality service, affordability, and compassionate care to more
            areas across the region remaining steadfast in its mission to care
            for communities, one branch at a time.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-12 max-w-4xl ml-auto">
          {/* Mission */}
          <div data-aos="fade-right" data-aos-delay="100">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Mission</h3>
            <div className="w-12 h-0.5 bg-green-500 mb-5" />
            <div className="space-y-4 text-gray-600 text-sm leading-relaxed">
              <p>
                To be the forefront chain pharmacy in innovation, delivering
                advanced solutions that transform healthcare, enhance patient
                outcomes and redefine the standard of care.
              </p>
              <p>
                Provide accessible and affordable medicines, and empower
                communities through the responsible use of medicines, and foster
                a healthier future for all.
              </p>
            </div>
          </div>

          {/* Vision */}
          <div data-aos="fade-left" data-aos-delay="200">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Vision</h3>
            <div className="w-12 h-0.5 bg-green-500 mb-5" />
            <p className="text-gray-600 text-sm leading-relaxed">
              To deliver high-quality pharmaceutical products and setting new
              benchmarks in care and community service, leading the way in
              pharmacy innovation, integrating digital tools and compassionate
              care to meet evolving needs of patients and community.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
