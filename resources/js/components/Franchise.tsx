import {
  ShieldCheck,
  Clock,
  Gift,
  Users,
  DollarSign,
  Activity,
  X,
  Mail,
  Phone,
  Construction,
} from "lucide-react";
import { useState } from "react";
import { ArrowIcon, Badge, SectionHeading } from "./Ui";

const benefits = [
  {
    icon: <ShieldCheck className="w-6 h-6" />,
    title: "Established Brand",
    desc: "Join a trusted pharmacy brand with a proven track record since 2021 — built on community trust.",
  },
  {
    icon: <Clock className="w-6 h-6" />,
    title: "Full Training & Support",
    desc: "Comprehensive onboarding, staff training, and ongoing operational support from our head office.",
  },
  {
    icon: <Gift className="w-6 h-6" />,
    title: "Affordable Investment",
    desc: "Accessible franchise packages designed for aspiring entrepreneurs — no pharmacy degree required.",
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "Growing Network",
    desc: "Be part of an expanding family of branches dedicated to serving Filipino communities nationwide.",
  },
  {
    icon: <DollarSign className="w-6 h-6" />,
    title: "Profitable Business",
    desc: "Medicines are an everyday need. Earn stable returns while making a meaningful impact in health.",
  },
  {
    icon: <Activity className="w-6 h-6" />,
    title: "Supplier Network",
    desc: "Access to our established network of trusted medicine suppliers ensuring affordable stock prices.",
  },
];

const steps = [
  {
    num: "01",
    title: "Submit Inquiry",
    desc: "Fill out the franchise inquiry form below. Our team will review your application within 3–5 business days.",
  },
  {
    num: "02",
    title: "Initial Interview",
    desc: "We'll schedule a call or visit to discuss your goals, preferred location, and the franchise package that fits you best.",
  },
  {
    num: "03",
    title: "Site Assessment",
    desc: "Our team will evaluate your proposed location to ensure it meets RPh Drughouse's standards for accessibility and coverage.",
  },
  {
    num: "04",
    title: "Sign Agreement",
    desc: "Once approved, you'll sign the franchise agreement and complete the initial investment requirements.",
  },
  {
    num: "05",
    title: "Training & Setup",
    desc: "Undergo our full onboarding program and prepare your branch with our layout guidelines, supplies, and system setup.",
  },
  {
    num: "06",
    title: "Grand Opening",
    desc: "Launch your RPh Drughouse branch with our support — and start serving your community!",
  },
];

const stats = [
  { val: "2021", label: "Founded" },
  { val: "3+", label: "Branches" },
  { val: "10k+", label: "Customers Served" },
  { val: "100%", label: "Filipino-Owned" },
];

const ctaBtnBase =
  "inline-flex items-center gap-2 font-bold px-6 py-3 rounded-xl transition-colors";

function FranchiseModal({ onClose }: { onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative bg-white rounded-3xl shadow-2xl max-w-md w-full p-8 text-center"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
        >
          <X className="w-4 h-4 text-gray-500" />
        </button>

        {/* Icon */}
        <div className="w-16 h-16 rounded-2xl bg-amber-50 text-amber-500 flex items-center justify-center mx-auto mb-5">
          <Construction className="w-8 h-8" />
        </div>

        {/* Heading */}
        <h2 className="text-2xl font-black text-gray-900 mb-2">Coming Soon!</h2>
        <p className="text-gray-500 text-sm leading-relaxed mb-6">
          Our franchise application portal is currently under development. In
          the meantime, please reach out to us directly and our franchise team
          will be happy to assist you.
        </p>

        {/* Contact options */}
        <div className="flex flex-col gap-3">
          <a
            href="mailto:rphdrughouse@gmail.com"
            className="flex items-center gap-3 px-5 py-3.5 rounded-xl border border-blue-100 bg-blue-50 hover:bg-blue-100 transition-colors group"
          >
            <div className="w-9 h-9 rounded-lg bg-blue-600 text-white flex items-center justify-center shrink-0">
              <Mail className="w-4 h-4" />
            </div>
            <div className="text-left">
              <div className="text-xs text-gray-400 font-medium">
                Email us at
              </div>
              <div className="text-sm font-bold text-blue-700 group-hover:text-blue-800">
                rphdrughouse@gmail.com
              </div>
            </div>
          </a>

          <a
            href="tel:+639XXXXXXXXX"
            className="flex items-center gap-3 px-5 py-3.5 rounded-xl border border-green-100 bg-green-50 hover:bg-green-100 transition-colors group"
          >
            <div className="w-9 h-9 rounded-lg bg-green-600 text-white flex items-center justify-center shrink-0">
              <Phone className="w-4 h-4" />
            </div>
            <div className="text-left">
              <div className="text-xs text-gray-400 font-medium">
                Call us at
              </div>
              <div className="text-sm font-bold text-green-700 group-hover:text-green-800">
                +(63)999-156-1692
              </div>
            </div>
          </a>
        </div>

        <p className="text-xs text-gray-400 mt-5">
          We typically respond within 1-2 business days.
        </p>
      </div>
    </div>
  );
}

export default function Franchise() {
  const [showModal, setShowModal] = useState(false);

  return (
    <section id="franchise" className="bg-white">
      {/* ── Hero Banner ── */}
      <div className="relative bg-linear-to-br from-blue-950 via-blue-900 to-blue-800 overflow-hidden">
        <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full bg-white/5" />
        <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-green-500/10" />

        <div className="relative max-w-7xl mx-auto px-6 py-24 md:py-32">
          <div data-aos="fade-down" data-aos-delay="50">
            <Badge label="Franchise Opportunities" />
          </div>
          <h1
            data-aos="fade-up"
            data-aos-delay="100"
            className="text-5xl md:text-6xl font-black text-white leading-tight mb-5 max-w-2xl"
          >
            Own an RPh Drughouse<span className="text-green-500">.</span>
          </h1>
          <p
            data-aos="fade-up"
            data-aos-delay="200"
            className="text-white/70 text-lg md:text-xl leading-relaxed max-w-xl mb-8"
          >
            Be your own boss while making a real difference. Join a growing
            network of community pharmacies that Filipinos trust.
          </p>
          <div
            data-aos="fade-up"
            data-aos-delay="300"
            className="flex flex-wrap gap-3"
          >
            <button
              onClick={() => setShowModal(true)}
              className={`${ctaBtnBase} bg-green-500 hover:bg-green-400 text-white shadow-lg shadow-green-900/30`}
            >
              Apply Now <ArrowIcon />
            </button>
            <a
              href="#franchise-steps"
              className={`${ctaBtnBase} bg-white/10 hover:bg-white/20 border border-white/30 text-white`}
            >
              How It Works
            </a>
          </div>
        </div>
      </div>

      {/* ── Stats Strip ── */}
      <div className="border-y border-gray-100 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {stats.map((s, i) => (
            <div key={s.label} data-aos="zoom-in" data-aos-delay={i * 80}>
              <div className="text-3xl font-black text-blue-900">{s.val}</div>
              <div className="text-xs text-gray-500 font-medium mt-1 uppercase tracking-wide">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Why Franchise ── */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div data-aos="fade-up" className="mb-12">
          <SectionHeading punct="?" className="text-4xl md:text-5xl mb-3">
            Why franchise with us
          </SectionHeading>
          <p className="text-gray-500 text-base max-w-lg">
            We give you everything you need to run a successful pharmacy — from
            training to supplier access.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {benefits.map((b, i) => (
            <div
              key={b.title}
              data-aos="fade-up"
              data-aos-delay={i * 80}
              className="group p-6 rounded-2xl border border-gray-100 hover:border-blue-200 hover:shadow-md hover:shadow-blue-50 transition-all"
            >
              <div className="w-11 h-11 rounded-xl bg-blue-50 group-hover:bg-blue-100 text-blue-600 flex items-center justify-center mb-4 transition-colors">
                {b.icon}
              </div>
              <h3 className="font-bold text-gray-900 mb-1.5">{b.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── How It Works ── */}
      <div id="franchise-steps" className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div data-aos="fade-up" className="mb-12">
            <SectionHeading className="text-4xl md:text-5xl mb-3">
              How it works
            </SectionHeading>
            <p className="text-gray-500 text-base max-w-lg">
              Six simple steps from inquiry to opening day.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {steps.map((s, i) => (
              <div
                key={s.num}
                data-aos="flip-left"
                data-aos-delay={i * 80}
                className="bg-white rounded-2xl p-6 border border-gray-100 relative overflow-hidden"
              >
                <span className="absolute top-4 right-5 text-5xl font-black text-gray-50 select-none">
                  {s.num}
                </span>
                <div className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-blue-600 text-white font-black text-sm mb-4">
                  {parseInt(s.num)}
                </div>
                <h3 className="font-bold text-gray-900 mb-1.5">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── CTA Banner ── */}
      <div
        id="franchise-form"
        className="bg-linear-to-br from-blue-950 to-blue-900 py-20"
      >
        <div data-aos="zoom-in" className="max-w-2xl mx-auto px-6 text-center">
          <SectionHeading
            punct="?"
            className="text-4xl md:text-5xl text-white mb-4"
          >
            Ready to start
          </SectionHeading>
          <p className="text-white/60 text-base mb-8 max-w-md mx-auto">
            Take the first step toward owning your own RPh Drughouse branch. Our
            franchise team is ready to guide you.
          </p>
          <button
            onClick={() => setShowModal(true)}
            className={`${ctaBtnBase} bg-green-500 hover:bg-green-400 active:scale-[0.98] text-white shadow-lg shadow-green-900/30 px-8 py-4 text-base`}
          >
            Apply Now <ArrowIcon />
          </button>
        </div>
      </div>

      {/* ── Franchise Application Modal ── */}
      {showModal && <FranchiseModal onClose={() => setShowModal(false)} />}
    </section>
  );
}
