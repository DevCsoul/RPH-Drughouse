import { Quote } from "lucide-react";
import { SectionHeading } from "./Ui";

interface Testimonial {
  text: string;
  name: string;
  role: string;
  initials: string;
  color: string;
}

const row1: Testimonial[] = [
  {
    text: "RPh Drughouse has been our family's go-to pharmacy since they opened. The staff really knows their medicines and always takes time to explain everything.",
    name: "Maria Santos",
    role: "Homemaker, Tacloban City",
    initials: "MS",
    color: "bg-blue-500",
  },
  {
    text: "Affordable prices and complete stocks! I never have to go anywhere else for my maintenance meds. RPh Drughouse is always ready.",
    name: "Jun Reyes",
    role: "OFW Family, Abuyog",
    initials: "JR",
    color: "bg-green-500",
  },
  {
    text: "As a nurse, I appreciate how the pharmacists here are very knowledgeable and patient. They counsel customers properly — that's rare nowadays.",
    name: "Kristine Lim",
    role: "Registered Nurse",
    initials: "KL",
    color: "bg-purple-500",
  },
  {
    text: "I love that RPh Drughouse is community-focused. They genuinely care about the people they serve, not just the profit. That's what keeps me coming back.",
    name: "Danilo Cruz",
    role: "Barangay Health Worker",
    initials: "DC",
    color: "bg-orange-500",
  },
  {
    text: "During the pandemic they were one of the few pharmacies that stayed open and kept prices fair. I'll never forget that. True community heroes.",
    name: "Rowena Abad",
    role: "Teacher, Leyte",
    initials: "RA",
    color: "bg-teal-500",
  },
  {
    text: "The branch near us is always clean, well-organized, and the staff is so friendly. It feels like you're being taken care of by family.",
    name: "Bong Macaraeg",
    role: "Local Business Owner",
    initials: "BM",
    color: "bg-red-500",
  },
];

const row2: Testimonial[] = [
  {
    text: "I decided to franchise RPh Drughouse and it's been one of the best decisions I've made. The support from the head office is excellent.",
    name: "Cecile Villanueva",
    role: "Franchise Owner, Leyte",
    initials: "CV",
    color: "bg-pink-500",
  },
  {
    text: "My lola's maintenance medicines are always available here. They even remind us when to restock. Such thoughtful service!",
    name: "Paolo Mendez",
    role: "Customer, Tacloban City",
    initials: "PM",
    color: "bg-indigo-500",
  },
  {
    text: "RPh Drughouse gave me the confidence to start a business. Their franchise model is straightforward and the brand is already trusted in our area.",
    name: "Aileen Tan",
    role: "Franchise Applicant",
    initials: "AT",
    color: "bg-yellow-500",
  },
  {
    text: "Super mura at buo ang stocks! Hindi ka nila papabalikin ng walang dala. That's why I only buy my medicines here.",
    name: "Emilio Fajardo",
    role: "Senior Citizen, Abuyog",
    initials: "EF",
    color: "bg-cyan-500",
  },
  {
    text: "The pharmacists always double-check drug interactions for me. As a diabetic patient, that extra care means everything to my health.",
    name: "Gloria Navarro",
    role: "Patient, Tacloban",
    initials: "GN",
    color: "bg-emerald-500",
  },
  {
    text: "From the moment they opened, RPh Drughouse has been consistent — consistent quality, consistent care, and consistently affordable.",
    name: "Rodel Castillo",
    role: "Community Leader",
    initials: "RC",
    color: "bg-violet-500",
  },
];

if (
  typeof document !== "undefined" &&
  !document.getElementById("marquee-keyframes")
) {
  const style = document.createElement("style");
  style.id = "marquee-keyframes";
  style.textContent = `
    @keyframes marquee-left  { 0% { transform: translateX(0); }    100% { transform: translateX(-50%); } }
    @keyframes marquee-right { 0% { transform: translateX(-50%); } 100% { transform: translateX(0); } }
  `;
  document.head.appendChild(style);
}

function TestimonialCard({ text, name, role, initials, color }: Testimonial) {
  return (
    <div className="shrink-0 w-80 bg-white border border-gray-200 rounded-2xl p-5 flex flex-col gap-3 shadow-sm hover:shadow-md hover:border-gray-300 transition-all duration-200 cursor-default">
      <Quote size={16} className="text-gray-300 shrink-0" />
      <p className="text-sm leading-relaxed text-gray-700 flex-1">{text}</p>
      <div className="flex items-center gap-2.5 mt-1">
        <div
          className={`w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0 ${color}`}
        >
          {initials}
        </div>
        <div>
          <div className="text-sm font-bold text-gray-900">{name}</div>
          <div className="text-xs text-gray-400 mt-0.5">{role}</div>
        </div>
      </div>
    </div>
  );
}

const maskStyle = {
  maskImage:
    "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
  WebkitMaskImage:
    "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
};

function MarqueeRow({
  items,
  direction,
}: {
  items: Testimonial[];
  direction: "left" | "right";
}) {
  const doubled = [...items, ...items];
  return (
    <div className="relative w-full overflow-hidden" style={maskStyle}>
      <div
        className="flex gap-4 w-max"
        style={{ animation: `marquee-${direction} 40s linear infinite` }}
        onMouseEnter={(e) =>
          ((e.currentTarget as HTMLDivElement).style.animationPlayState =
            "paused")
        }
        onMouseLeave={(e) =>
          ((e.currentTarget as HTMLDivElement).style.animationPlayState =
            "running")
        }
      >
        {doubled.map((t, i) => (
          <TestimonialCard key={i} {...t} />
        ))}
      </div>
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 overflow-hidden bg-gray-50">
      <div data-aos="fade-up" className="max-w-7xl mx-auto px-6 mb-12">
        <SectionHeading className="text-4xl md:text-5xl mb-3">
          What people say
        </SectionHeading>
        <p className="text-gray-500 text-base max-w-lg">
          Real stories from the customers and partners who trust RPh Drughouse
          every day.
        </p>
      </div>
      <div data-aos="fade-up" data-aos-delay="100">
        <MarqueeRow items={row1} direction="left" />
        <div className="h-4" />
        <MarqueeRow items={row2} direction="right" />
      </div>
    </section>
  );
}
