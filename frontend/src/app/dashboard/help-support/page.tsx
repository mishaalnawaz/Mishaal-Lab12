"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useSidebar } from "@/components/SidebarContext";
import {
  ArrowLeft,
  CircleHelp,
  Menu,
  ChevronDown,
  Mail,
  MessageCircleWarning,
  Search,
} from "lucide-react";

// ============================================================
// FAQ DATA
// ============================================================
// To add a new FAQ, add a new object to this list.
// "category" must be one of the names in the categories list below.

const faqs = [
  // ---------- About ----------
  {
    category: "About",
    question: "What is EndoVision AI?",
    answer:
      "EndoVision AI is a web-based clinical decision-support platform. You upload an endoscopic image, and the system predicts the most likely gastrointestinal condition, highlights the image regions that influenced the prediction, and explains the result in plain English.",
  },
  {
    category: "About",
    question: "Which conditions can it detect?",
    answer:
      "The system classifies images into 27 classes covering anatomical landmarks, pathological findings and normal findings across both the upper and lower GI tract. It is trained on the GastroVision clinical dataset.",
  },
  {
    category: "About",
    question: "Who is EndoVision AI designed for?",
    answer:
      "It is designed for gastroenterologists and general practitioners, especially in settings where specialist access is limited. It can also support medical education and clinical research.",
  },
  {
    category: "About",
    question: "Does it analyze live endoscopy video?",
    answer:
      "No. EndoVision AI works on still endoscopic images only. It does not analyze live video and is not integrated with hospital information systems.",
  },

  // ---------- Using the App ----------
  {
    category: "Using the App",
    question: "How do I run a prediction?",
    answer:
      "Open New Prediction from the sidebar, then drag and drop an image or click Browse Image. Once the image is uploaded, click Analyze Image. When the analysis finishes, the Prediction Result page opens automatically.",
  },
  {
    category: "Using the App",
    question: "What image formats are supported?",
    answer:
      "You can upload JPG, JPEG or PNG images. For best results, use clear, well-lit images that focus on the affected area and avoid blurry frames.",
  },
  {
    category: "Using the App",
    question: "Where can I see my past predictions?",
    answer:
      "Open History from the sidebar. You can search by Case ID, and click any case to reopen its result and heatmap.",
  },
  {
    category: "Using the App",
    question: "How do I change my profile or password?",
    answer:
      "Open Settings from the sidebar. From there you can edit your profile, change your password and manage notifications.",
  },

  // ---------- Results ----------
  {
    category: "Results",
    question: "How do I read the confidence score?",
    answer:
      "The confidence score shows how certain the model is about its top prediction. A higher percentage means stronger model confidence, but every result should still be reviewed together with the clinical findings.",
  },
  {
    category: "Results",
    question: "What is the Grad-CAM heatmap?",
    answer:
      "The heatmap is a color overlay on the original image. Warmer regions (red and yellow) show where the model focused most when making its prediction, so you can check whether it looked at the relevant area.",
  },
  {
    category: "Results",
    question: "What does Top 3 Predictions mean?",
    answer:
      "It lists the three most likely conditions with their confidence scores. If the top two scores are close, the image may be ambiguous and needs closer clinical review.",
  },
  {
    category: "Results",
    question: "Why might a prediction be less reliable?",
    answer:
      "Some conditions have far fewer training images than others, and poor image quality can also affect results. Treat low-confidence predictions with extra caution and confirm them clinically.",
  },

  // ---------- Safety ----------
  {
    category: "Safety",
    question: "Can EndoVision AI replace a doctor's diagnosis?",
    answer:
      "No. It is a decision-support tool only. The clinician always keeps the final authority, and the system does not provide treatment recommendations.",
  },
  {
    category: "Safety",
    question: "Is my patient data secure?",
    answer:
      "Uploaded images and prediction history are stored securely and are only accessible from your account. You can manage your account and history from the Settings page.",
  },
];

const categories = ["All", "About", "Using the App", "Results", "Safety"];

// ============================================================
// HELP & SUPPORT PAGE
// ============================================================

export default function HelpSupportPage() {
  const { setMenuOpen } = useSidebar();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [openFaq, setOpenFaq] = useState<string | null>(faqs[0].question);

  // ============================================================
  // FILTER (category + search)
  // ============================================================

  const filteredFaqs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return faqs.filter((faq) => {
      const matchesCategory =
        selectedCategory === "All" || faq.category === selectedCategory;

      const matchesSearch =
        !q ||
        faq.question.toLowerCase().includes(q) ||
        faq.answer.toLowerCase().includes(q);

      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  return (
    // The layout is fixed to the screen height, so this page scrolls
    // inside itself when its content is taller than the screen.
    <div className="relative h-full overflow-y-auto text-slate-800 lg:min-w-0">
      {/* Background gradient and decorative accents (same as other pages) */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[220px] overflow-hidden bg-gradient-to-b from-[#EAF1FF] via-[#F2F6FC] to-[#F5F8FC]">
        <div className="absolute -left-24 top-[-100px] h-[260px] w-[260px] rounded-full bg-[#1D66E8]/10 blur-3xl" />
        <div className="absolute right-[8%] top-[-110px] h-[280px] w-[280px] rounded-full bg-cyan-400/10 blur-3xl" />
      </div>

      <div className="relative z-10 px-4 py-4 sm:px-6 sm:py-5 lg:px-8">
        {/* ====================================================
            HEADER
        ==================================================== */}

        <div className="mb-4 flex items-center gap-3">
          {/* Mobile sidebar menu button */}
          <button
            onClick={() => setMenuOpen(true)}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#17213b] shadow-sm lg:hidden"
          >
            <Menu size={19} />
          </button>

          {/* Back to Dashboard */}
          <Link
            href="/dashboard"
            aria-label="Back to Dashboard"
            title="Back to Dashboard"
            className="
              flex h-9 w-9 shrink-0 items-center justify-center
              rounded-xl border border-slate-200 bg-white
              text-[#315FEA] shadow-sm transition
              hover:-translate-x-0.5 hover:bg-slate-50
            "
          >
            <ArrowLeft size={17} />
          </Link>

          {/* Page icon */}
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#1B63E8] to-[#22B8D6] text-white shadow-md shadow-blue-950/10">
            <CircleHelp size={17} />
          </div>

          {/* Page title and description */}
          <div className="min-w-0">
            <h2 className="font-heading text-[19px] font-bold leading-tight text-[#0B1B59]">
              Help & Support
            </h2>

            <p className="text-[11.5px] text-slate-500">
              Find answers or get in touch with our team.
            </p>
          </div>
        </div>

        {/* ====================================================
            SEARCH (full width)
        ==================================================== */}

        <div className="relative w-full">
          <Search
            size={15}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for a question..."
            className="
              w-full rounded-xl
              border border-slate-200
              bg-white py-2.5 pl-9 pr-4
              text-[12.5px] text-[#17213b]
              placeholder:text-slate-400
              outline-none transition
              focus:border-[#315FEA]/40
              focus:ring-2 focus:ring-[#315FEA]/10
            "
          />
        </div>

        {/* ====================================================
            CATEGORY BUTTONS
        ==================================================== */}

        <div className="mt-3 flex flex-wrap gap-2">
          {categories.map((category) => {
            const active = selectedCategory === category;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`
                  rounded-full border px-3.5 py-1.5
                  text-[12px] font-semibold transition
                  ${
                    active
                      ? "border-transparent bg-gradient-to-r from-[#1B63E8] to-[#22B8D6] text-white shadow-sm"
                      : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                  }
                `}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* ====================================================
            FAQ LIST (full width)
        ==================================================== */}

        <div
          className="
            mt-4 overflow-hidden rounded-2xl
            border border-slate-200 bg-white
            shadow-[0_8px_30px_rgba(22,45,92,0.05)]
          "
        >
          {filteredFaqs.length === 0 ? (
            <div className="px-5 py-10 text-center">
              <p className="text-[13px] font-semibold text-slate-700">
                No questions found
              </p>

              <p className="mt-1 text-[11.5px] text-slate-400">
                Try a different keyword or category, or contact our support
                team below.
              </p>
            </div>
          ) : (
            filteredFaqs.map((faq, index) => {
              const isOpen = openFaq === faq.question;

              return (
                <div
                  key={faq.question}
                  className={index !== 0 ? "border-t border-slate-100" : ""}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : faq.question)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-slate-50/70"
                  >
                    <div className="min-w-0">
                      <p className="text-[13px] font-semibold text-slate-800">
                        {faq.question}
                      </p>

                      <p className="mt-0.5 text-[10.5px] font-medium text-[#315FEA]">
                        {faq.category}
                      </p>
                    </div>

                    <ChevronDown
                      size={16}
                      className={`shrink-0 text-slate-400 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-4">
                      <p className="text-[12.5px] leading-6 text-slate-500">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* ====================================================
            CONTACT + REPORT (2 cards in one row)
        ==================================================== */}

        <div className="mb-3 mt-6">
          <h3 className="font-heading text-[13px] font-bold text-[#0B1B59]">
            Still need help?
          </h3>

          <p className="mt-1 text-[11.5px] text-slate-500">
            Reach out to our support team or report a problem.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {/* Email support */}
          <a
            href="mailto:support@endovision.ai"
            className="
              flex items-center gap-3.5 rounded-2xl
              border border-slate-200 bg-white p-4
              shadow-[0_8px_30px_rgba(22,45,92,0.05)]
              transition hover:-translate-y-0.5
              hover:shadow-[0_12px_35px_rgba(22,45,92,0.09)]
            "
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#E9F0FF] to-[#D9F6FA] text-[#315FEA]">
              <Mail size={19} />
            </div>

            <div className="min-w-0">
              <p className="text-[12.5px] font-semibold text-slate-800">
                Email Support
              </p>

              <p className="mt-0.5 truncate text-[11.5px] text-slate-500">
                support@endovision.ai
              </p>
            </div>
          </a>

          {/* Report a problem (opens the mail app with a ready subject) */}
          <a
            href="mailto:support@endovision.ai?subject=EndoVision%20AI%20-%20Problem%20Report&body=Please%20describe%20the%20problem%20below%3A%0D%0A%0D%0A"
            className="
              flex items-center gap-3.5 rounded-2xl
              border border-slate-200 bg-white p-4 text-left
              shadow-[0_8px_30px_rgba(22,45,92,0.05)]
              transition hover:-translate-y-0.5
              hover:shadow-[0_12px_35px_rgba(22,45,92,0.09)]
            "
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-500">
              <MessageCircleWarning size={19} />
            </div>

            <div className="min-w-0">
              <p className="text-[12.5px] font-semibold text-slate-800">
                Report a Problem
              </p>

              <p className="mt-0.5 text-[11.5px] text-slate-500">
                Found a bug or a wrong prediction?
              </p>
            </div>
          </a>
        </div>

        {/* Footer */}
        <div className="pb-2 pt-7 text-center">
          <p className="text-[10px] text-slate-400">
            EndoVision AI · Clinical Decision Support Platform
          </p>
        </div>
      </div>
    </div>
  );
}