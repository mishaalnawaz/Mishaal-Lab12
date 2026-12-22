"use client";

import {
  ImageUp,
  ScanSearch,
  BrainCircuit,
  ScanEye,
} from "lucide-react";

// ==============================
// WORKFLOW STEPS
// ==============================

const steps = [
  {
    number: "01",
    icon: ImageUp,
    title: "Upload Image",
    description: "Upload endoscopic image",
  },
  {
    number: "02",
    icon: ScanSearch,
    title: "AI Analysis",
    description: "AI model analyzes the image",
  },
  {
    number: "03",
    icon: BrainCircuit,
    title: "Disease Prediction",
    description: "Get disease prediction with confidence score",
  },
  {
    number: "04",
    icon: ScanEye,
    title: "Heatmap Explanation",
    description: "View Grad-CAM heatmap for visual explanation",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="
        relative
        bg-gradient-to-b
        from-blue-50/50
        via-white
        to-white
        px-6
        pb-8
        pt-8
      "
    >
      {/* ================= MAIN CONTAINER ================= */}

      <div className="mx-auto w-full max-w-[1090px]">

        {/* ================= HEADER ================= */}

        <div className="mb-8 max-w-2xl">

          {/* Section Badge */}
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
            Simple Workflow
          </span>

          {/* Section Heading - Poppins */}
          <h2
            className="
              mt-3
              font-heading
              text-3xl
              font-semibold
              leading-tight
              text-[#0B1B59]
              sm:text-4xl
            "
          >
            How EndoVision AI Works
          </h2>

          {/* Section Description - Inter */}
          <p
            className="
              mt-3
              font-body
              text-sm
              font-normal
              leading-6
              text-slate-500
              sm:text-base
              whitespace-nowrap
            "
          >
            From image upload to an explainable diagnosis in four simple
            steps, helping doctors analyze endoscopic images more efficiently.
          </p>
        </div>

        {/* ================= STEPS CARD ================= */}

        <div
          className="
            rounded-3xl
            border
            border-slate-100
            bg-white/60
            p-8
            shadow-sm
            backdrop-blur-sm
            lg:px-10
          "
        >
          <div
            className="
              grid
              grid-cols-1
              gap-12
              md:grid-cols-2
              lg:grid-cols-4
              lg:gap-0
            "
          >
            {steps.map((step, i) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="
                    group
                    relative
                    flex
                    flex-col
                    items-center
                    text-center
                    lg:px-6
                  "
                >
                  {/* ================= CONNECTING LINE ================= */}

                  {i < steps.length - 1 && (
                    <div
                      className="
                        pointer-events-none
                        absolute
                        left-[calc(50%+32px)]
                        top-8
                        hidden
                        h-px
                        w-[calc(100%-64px)]
                        bg-gradient-to-r
                        from-blue-300
                        to-blue-200
                        lg:block
                      "
                    />
                  )}

                  {/* ================= STEP ICON ================= */}

                  <div
                    className="
                      relative
                      z-10
                      flex
                      h-16
                      w-16
                      shrink-0
                      items-center
                      justify-center
                      rounded-2xl
                      bg-gradient-to-br
                      from-blue-50
                      to-blue-100/70
                      text-blue-600
                      shadow-sm
                      ring-1
                      ring-blue-100
                      transition-all
                      duration-300
                      group-hover:-translate-y-1
                      group-hover:shadow-md
                      group-hover:shadow-blue-200/50
                    "
                  >
                    <Icon
                      className="h-7 w-7"
                      strokeWidth={1.35}
                    />

                    {/* Step Number - Inter */}
                    <span
                      className="
                        absolute
                        -right-2
                        -top-2
                        flex
                        h-6
                        w-6
                        items-center
                        justify-center
                        rounded-full
                        bg-blue-600
                        font-body
                        text-[11px]
                        font-medium
                        text-white
                        shadow-sm
                      "
                    >
                      {step.number}
                    </span>
                  </div>

                  {/* ================= STEP TITLE ================= */}

                  <h3
                    className="
                      mt-5
                      font-heading
                      text-base
                      font-medium
                      text-slate-900
                    "
                  >
                    {step.title}
                  </h3>

                  {/* ================= STEP DESCRIPTION ================= */}

                  <p
                    className="
                      mt-1.5
                      max-w-[190px]
                      font-body
                      text-sm
                      font-normal
                      leading-5
                      text-slate-500
                    "
                  >
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}