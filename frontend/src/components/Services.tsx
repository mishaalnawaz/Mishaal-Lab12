"use client";

import {
  ScanSearch,
  Flame,
  Percent,
  ShieldCheck,
  History,
  ImageUp,
} from "lucide-react";

const services = [
  {
    icon: ScanSearch,
    title: "AI Disease Classification",
    description:
      "Analyze endoscopic images across 27 gastrointestinal disease categories.",
  },
  {
    icon: Flame,
    title: "Heatmap Explanation",
    description:
      "Grad-CAM heatmaps highlight the image regions influencing each prediction.",
  },
  {
    icon: Percent,
    title: "Confidence Scores",
    description:
      "View the top-3 predicted classes with their confidence scores.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Doctor Accounts",
    description:
      "Authenticated access keeps each doctor's prediction workspace private.",
  },
  {
    icon: History,
    title: "Prediction History",
    description:
      "Automatically save previous analyses for quick review and comparison.",
  },
  {
    icon: ImageUp,
    title: "Easy Image Upload",
    description:
      "Upload JPG or PNG endoscopic images with automatic format validation and preprocessing.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="
        relative
        overflow-hidden
        bg-gradient-to-b
        from-white
        via-blue-50/20
        to-white
        px-6
        py-8
      "
    >
      {/* =========================================================
          BACKGROUND DECORATION
      ========================================================= */}

      <div
        className="
          pointer-events-none
          absolute
          -left-40
          top-20
          h-72
          w-72
          rounded-full
          bg-blue-100/30
          blur-3xl
        "
      />

      <div
        className="
          pointer-events-none
          absolute
          -right-32
          bottom-0
          h-64
          w-64
          rounded-full
          bg-blue-50/40
          blur-3xl
        "
      />

      {/* =========================================================
          MAIN CONTENT
      ========================================================= */}

      <div className="relative mx-auto w-full max-w-[1090px]">

        {/* =======================================================
            SECTION HEADER
        ======================================================= */}

        <div className="mb-7">

          {/* Badge */}
          <span
            className="
              inline-flex
              items-center
              gap-2
              rounded-full
              bg-blue-50
              px-4
              py-1.5
              font-body
              text-sm
              font-medium
              text-blue-600
              ring-1
              ring-blue-100
            "
          >
            <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
            What We Offer
          </span>

          {/* Heading */}
          <h2
            className="
              mt-2
              font-heading
              text-3xl
              font-semibold
              leading-tight
              text-[#0B1B59]
              sm:text-4xl
            "
          >
            Services
          </h2>

          {/* Description */}
          <p
            className="
              mt-2
              font-body
              text-base
              leading-6
              text-slate-500
              lg:whitespace-nowrap
            "
          >
            AI-assisted services designed to improve the accuracy,
            transparency, and efficiency of gastrointestinal disease analysis.
          </p>
        </div>

        {/* =========================================================
            SERVICES
        ========================================================= */}

        <div
          className="
            grid
            grid-cols-1
            gap-x-10
            gap-y-0
            sm:grid-cols-2
          "
        >
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                style={{
                  animationDelay: `${index * 80}ms`,
                }}
                className="
                  animate-service-card
                  group
                  relative
                  flex
                  gap-4
                  border-b
                  border-slate-100
                  py-5
                  transition-all
                  duration-300
                  hover:border-blue-100
                "
              >
                {/* =================================================
                    ICON
                ================================================= */}

                <div
                  className="
                    flex
                    h-10
                    w-10
                    shrink-0
                    items-center
                    justify-center
                    rounded-xl
                    bg-blue-50
                    ring-1
                    ring-blue-100
                    transition-all
                    duration-300
                    group-hover:bg-blue-600
                    group-hover:ring-blue-600
                  "
                >
                  <Icon
                    className="
                      h-5
                      w-5
                      text-blue-600
                      transition-colors
                      duration-300
                      group-hover:text-white
                    "
                    strokeWidth={1.75}
                  />
                </div>

                {/* =================================================
                    CONTENT
                ================================================= */}

                <div className="min-w-0 flex-1">

                  {/* Number + Title */}
                  <div className="flex items-center gap-2">
                    <span
                      className="
                        font-body
                        text-[11px]
                        font-medium
                        text-blue-500
                      "
                    >
                      0{index + 1}
                    </span>

                    <h3
                      className="
                        font-heading
                        text-base
                        font-semibold
                        leading-5
                        text-slate-900
                      "
                    >
                      {service.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p
                    className="
                      mt-1.5
                      font-body
                      text-sm
                      leading-5
                      text-slate-500
                    "
                  >
                    {service.description}
                  </p>
                </div>

                {/* Subtle Hover Line */}
                <div
                  className="
                    absolute
                    bottom-0
                    left-0
                    h-[2px]
                    w-0
                    rounded-full
                    bg-blue-600
                    transition-all
                    duration-300
                    group-hover:w-8
                  "
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}