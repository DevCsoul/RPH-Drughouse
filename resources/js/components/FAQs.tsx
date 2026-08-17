import { useState } from "react";
import { Plus } from "lucide-react";
import { SectionHeading } from "./Ui";

interface FaqItem {
  q: string;
  a: string;
}

const faqs: FaqItem[] = [
  {
    q: "Do I need to be a licensed pharmacist to own a franchise?",
    a: "No, you don't need to be a pharmacist. However, a licensed pharmacist must be present on-site during operating hours as required by Philippine law. We can assist you in finding qualified staff.",
  },
  {
    q: "How much does it cost to open an RPh Drughouse franchise?",
    a: "Our franchise packages are designed to be accessible. Investment packages vary depending on location size and scope. Contact us for a detailed breakdown tailored to your preferred setup.",
  },
  {
    q: "Where can I open a franchise branch?",
    a: "We prioritize underserved communities and areas with limited pharmacy access. We evaluate all proposed locations to ensure they meet our coverage and community needs criteria.",
  },
  {
    q: "What support will I receive as a franchisee?",
    a: "You'll receive full onboarding training, access to our supplier network, marketing materials, operational guidance, and continued support from our head office team.",
  },
  {
    q: "How long does the entire application process take?",
    a: "From initial inquiry to grand opening, the typical process takes 6–12 weeks depending on location readiness, document processing, and permit acquisition.",
  },
];

function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="space-y-3">
      {items.map((item, i) => (
        <div
          key={i}
          data-aos="fade-up"
          data-aos-delay={i * 80}
          className="border border-gray-200 rounded-xl overflow-hidden"
        >
          <button
            onClick={() => setOpen(open === i ? null : i)}
            className="w-full flex items-center justify-between px-5 py-4 text-left bg-white hover:bg-gray-50 transition-colors"
          >
            <span className="font-semibold text-gray-900 text-sm md:text-base pr-4">
              {item.q}
            </span>
            <span
              className={`shrink-0 w-6 h-6 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${open === i ? "border-green-500 bg-green-500 text-white rotate-45" : "border-gray-300 text-gray-400"}`}
            >
              <Plus size={12} strokeWidth={2.5} />
            </span>
          </button>
          {open === i && (
            <div className="px-5 pb-5 pt-1 bg-white">
              <p className="text-gray-600 text-sm leading-relaxed">{item.a}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default function FAQs() {
  return (
    <div id="faqs" className="max-w-4xl mx-auto px-6 py-20">
      <div data-aos="fade-up" className="mb-10">
        <SectionHeading className="text-4xl md:text-5xl mb-3">
          Frequently Asked Questions
        </SectionHeading>
        <p className="text-gray-500 text-base">
          Find our most frequently asked questions here to get the information
          you need, right when you need it.
        </p>
      </div>
      <FaqAccordion items={faqs} />
    </div>
  );
}
