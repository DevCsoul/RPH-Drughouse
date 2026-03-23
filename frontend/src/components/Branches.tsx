import { useState } from "react";

const branches = [
  {
    id: 1,
    name: "Branch 1",
    address:
      "Niones Building, Caibaan Road, Corner 1, Tacloban City, 6500 Leyte. Behind CitiHardware",
    contact: "(053) 123-4567",
    hours: "8am - 5pm",
    mapUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3921.123456789!2d125.0!3d11.24!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTHCsDE0JzI0LjAiTiAxMjXCsDAwJzAwLjAiRQ!5e1!3m2!1sen!2sph!4v1234567890",
  },
  {
    id: 2,
    name: "Branch 2",
    address:
      "Corner Salazar and Justice Romualdez Street, Tacloban City, Leyte",
    contact: "(053) 234-5678",
    hours: "8am - 5pm",
    mapUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3921.987654321!2d125.02!3d11.25!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTHCsDE1JzAwLjAiTiAxMjXCsDAxJzEyLjAiRQ!5e1!3m2!1sen!2sph!4v1234567890",
  },
  {
    id: 3,
    name: "Branch 3",
    address: "Brgy. Nalibunan, Abuyog, Leyte",
    contact: "(053) 345-6789",
    hours: "8am - 5pm",
    mapUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3921.111222333!2d125.03!3d10.74!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTDCsDQ0JzI0LjAiTiAxMjXCsDAxJzQ4LjAiRQ!5e1!3m2!1sen!2sph!4v1234567890",
  },
];

export default function Branches() {
  const [activeBranch, setActiveBranch] = useState(branches[0]);

  return (
    <>
      {/* ── Where are we located (blue banner) ── */}
      <section className="bg-blue-600 py-16 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-10">
          <div data-aos="fade-right" className="flex-1 text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Where are we located?
            </h2>
            <p className="text-white/80 text-sm leading-relaxed max-w-xs">
              Niones Building, Caibaan Road, Corner 1, Tacloban City, 6500
              Leyte. Behind CitiHardware
            </p>
          </div>
          <div
            data-aos="fade-left"
            data-aos-delay="150"
            className="flex-1 w-full"
          >
            <iframe
              src={branches[0].mapUrl}
              className="w-full h-80 rounded-2xl shadow-lg border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* ── Some of Our Branches ── */}
      <section id="branches" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2
            data-aos="fade-up"
            className="text-4xl md:text-5xl font-black text-gray-900 mb-10"
          >
            Some of Our Branches
          </h2>

          <div className="flex flex-col md:flex-row gap-10">
            {/* Branch list */}
            <div className="flex-1 space-y-8">
              {branches.map((branch, i) => (
                <div
                  key={branch.id}
                  data-aos="fade-right"
                  data-aos-delay={i * 100}
                  className="flex gap-4"
                >
                  <div className="mt-1 shrink-0">
                    <span
                      className={`block w-3.5 h-3.5 rounded-full mt-1 transition-colors ${activeBranch.id === branch.id ? "bg-blue-600" : "bg-blue-300"}`}
                    />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-base mb-1">
                      {branch.name} -{" "}
                      <button
                        onClick={() => setActiveBranch(branch)}
                        className="text-green-500 hover:text-green-600 font-bold transition-colors cursor-pointer"
                      >
                        Map
                      </button>
                    </h3>
                    <p className="text-gray-600 text-sm">
                      Address: {branch.address}
                    </p>
                    <p className="text-gray-600 text-sm">
                      Contact: {branch.contact}
                    </p>
                    <p className="text-gray-600 text-sm">
                      Business hours: {branch.hours}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Google Maps embed */}
            <div data-aos="fade-left" data-aos-delay="100" className="flex-1">
              <iframe
                key={activeBranch.id}
                src={activeBranch.mapUrl}
                className="w-full h-80 rounded-2xl shadow-md border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
