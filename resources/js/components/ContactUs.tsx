import { Mail, Phone } from "lucide-react";

const contactDetails = [
  {
    label: "Email",
    value: "rphdrughouse@yahoo.com.ph",
    icon: <Mail className="w-5 h-5 text-white" />,
  },
  {
    label: "Phone",
    value: "0999-156-1692",
    icon: <Phone className="w-5 h-5 text-white" />,
  },
];

const inputClass =
  "w-full border border-gray-200 rounded-lg px-4 py-3 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition";

export default function ContactUs() {
  return (
    <section id="contact" className="py-16 px-6 bg-blue-600">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left: Get in Touch */}
        <div data-aos="fade-right" className="text-white space-y-8">
          <div className="space-y-4">
            <p className="text-blue-200 uppercase tracking-widest text-sm font-semibold">
              Contact Us
            </p>
            <h1 className="text-4xl font-bold leading-tight">Get in Touch</h1>
            <p className="text-blue-100 text-lg leading-relaxed">
              We're here to help and answer any questions you might have. We
              look forward to hearing from you.
            </p>
          </div>

          <div className="space-y-5">
            {contactDetails.map(({ label, value, icon }, i) => (
              <div
                key={label}
                data-aos="fade-right"
                data-aos-delay={(i + 1) * 100}
                className="flex items-start gap-4"
              >
                <div className="bg-blue-500 p-3 rounded-xl mt-1 shrink-0">
                  {icon}
                </div>
                <div>
                  <label className="text-blue-200 text-sm font-medium uppercase tracking-wider">
                    {label}
                  </label>
                  <p className="text-white font-semibold mt-1">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Contact Form */}
        <div
          data-aos="fade-left"
          data-aos-delay="150"
          className="bg-white py-8 px-8 rounded-2xl shadow-2xl space-y-6 w-full"
        >
          <h2 className="text-xl font-bold text-gray-800">Send us a message</h2>

          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-600 uppercase tracking-wide">
              Subject
            </label>
            <input
              type="text"
              name="subject"
              placeholder="Regarding..."
              className={inputClass}
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-600 uppercase tracking-wide">
              Message
            </label>
            <textarea
              name="message"
              placeholder="Your message here..."
              rows={5}
              className={`${inputClass} resize-none`}
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200"
          >
            Submit
          </button>
        </div>
      </div>
    </section>
  );
}
