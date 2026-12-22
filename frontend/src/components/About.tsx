"use client";

import {
  AlertCircle,
  Activity,
  Layers,
  Ban,
} from "lucide-react";

export default function About() {
  return (
    <section
      id="about"
      className="
        relative
        overflow-hidden
        bg-gradient-to-b
        from-white
        via-blue-50/30
        to-white
        px-6
        pb-8
        pt-8
      "
    >
      {/* =========================================================
          BACKGROUND DECORATIVE GLOW
      ========================================================= */}
      <div
        className="
          pointer-events-none
          absolute
          -right-40
          top-20
          h-96
          w-96
          rounded-full
          bg-blue-100/40
          blur-3xl
        "
      />

      {/* =========================================================
          MAIN CONTENT
      ========================================================= */}
      <div
        className="
          relative
          mx-auto
          grid
          w-full
          max-w-[1090px]
          gap-12
          lg:grid-cols-2
          lg:items-start
        "
      >
        {/* =======================================================
            LEFT COLUMN
        ======================================================= */}
        <div>
          {/* ================= SECTION BADGE ================= */}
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
            <span
              className="
                h-1.5
                w-1.5
                rounded-full
                bg-blue-600
              "
            />

            About the Project
          </span>

          {/* ================= MAIN HEADING ================= */}
          <h2
            className="
              mt-3
              max-w-[620px]
              font-heading
              text-3xl
              font-semibold
              leading-[1.12]
              tracking-tight
              text-[#0B1B59]
              sm:text-4xl
            "
          >
            Endoscopy saves lives.{" "}
            <span className="text-blue-600">
              But it depends on the eye behind it
            </span>
          </h2>

          {/* ================= FIRST PARAGRAPH ================= */}
          <p
            className="
              mt-4
              max-w-[620px]
              text-justify
              font-body
              text-[15px]
              font-normal
              leading-6
              text-slate-500
            "
          >
            <span className="font-bold text-[#0B1B59]/75">
              EndoVision AI
            </span>{" "}
            is a web-based clinical decision-support platform designed to
            assist doctors in the accurate analysis of{" "}
            <span className="font-bold text-[#0B1B59]/75">
              gastrointestinal endoscopic images
            </span>
            . Built on the{" "}
            <span className="font-bold text-[#0B1B59]/75">
              GastroVision dataset
            </span>
            , our deep learning model performs{" "}
            <span className="font-bold text-[#0B1B59]/75">
              multi-class classification across 27 distinct disease
              categories
            </span>
            , covering both upper and lower gastrointestinal tract
            conditions. This is a significant improvement over existing
            systems that are typically limited to just{" "}
            <span className="font-bold text-[#0B1B59]/75">
              8 disease classes
            </span>
            .
          </p>

          {/* ================= SECOND PARAGRAPH ================= */}
          <p
            className="
              mt-4
              max-w-[620px]
              text-justify
              font-body
              text-[15px]
              font-normal
              leading-6
              text-slate-500
            "
          >
            Beyond accurate predictions, EndoVision integrates{" "}
            <span className="font-bold text-[#0B1B59]/75">
              Explainable AI through Grad-CAM heatmap visualization
            </span>
            , highlighting the exact regions influencing each diagnosis to
            ensure transparency clinicians can trust. Designed for both
            experienced gastroenterologists and general practitioners, the
            platform aims to{" "}
            <span className="font-bold text-[#0B1B59]/75">
              reduce diagnostic variability, minimize manual interpretation
              errors, and support faster, more informed clinical decisions
            </span>
            . It serves as a reliable second opinion rather than a replacement
            for professional medical judgment.
          </p>
        </div>

        {/* =======================================================
            RIGHT COLUMN
        ======================================================= */}
        <div
          className="
            relative
            rounded-3xl
            border
            border-slate-100
            bg-white
            p-6
            shadow-lg
            shadow-blue-100/60
            ring-1
            ring-slate-100
            lg:mt-[2.25rem]
            lg:p-7
          "
        >
          {/* =====================================================
              STATISTIC HIGHLIGHT
          ===================================================== */}
          <div
            className="
              rounded-2xl
              bg-gradient-to-br
              from-blue-50
              to-blue-50/40
              p-5
              ring-1
              ring-blue-100/60
            "
          >
            {/* Statistic Icon */}
            <div
              className="
                flex
                h-9
                w-9
                items-center
                justify-center
                rounded-full
                bg-white
                shadow-sm
              "
            >
              <Activity
                className="h-[18px] w-[18px] text-blue-600"
                strokeWidth={1.75}
              />
            </div>

            {/* Statistic */}
            <p
              className="
                mt-3
                font-heading
                text-4xl
                font-semibold
                leading-none
                text-[#0B1B59]
              "
            >
              348K+
            </p>

            {/* Statistic Description */}
            <p
              className="
                mt-2
                font-body
                text-xs
                font-normal
                leading-5
                text-slate-500
              "
            >
              New GI cancer cases reported in the US in 2023 alone
            </p>
          </div>

          {/* ================= SUPPORTING EXPLANATION ================= */}
          <p
            className="
              mt-4
              text-justify
              font-body
              text-sm
              font-normal
              leading-6
              text-slate-500
            "
          >
            Diagnostic accuracy remains heavily operator dependent. Manual
            interpretation varies with physician experience, and miss rates
            for polyps and early stage cancers stay clinically significant.
          </p>

          {/* ================= DIVIDER ================= */}
          <div className="my-5 h-px bg-slate-100" />

          {/* =====================================================
              DISEASE CLASS COVERAGE
          ===================================================== */}
          <div>
            {/* Coverage Heading */}
            <p
              className="
                flex
                items-center
                gap-2
                font-body
                text-sm
                font-medium
                text-[#0B1B59]
              "
            >
              <Layers
                className="h-4 w-4 text-blue-600"
                strokeWidth={1.75}
              />

              Disease Class Coverage
            </p>

            {/* Coverage Bars */}
            <div className="mt-4 space-y-4">

              {/* ================= ENDOVISION AI ================= */}
              <div>
                <div
                  className="
                    flex
                    items-center
                    justify-between
                    font-body
                    text-xs
                  "
                >
                  <span className="font-medium text-blue-600">
                    EndoVision AI
                  </span>

                  <span className="font-medium text-[#0B1B59]">
                    27 classes
                  </span>
                </div>

                {/* Coverage Bar */}
                <div
                  className="
                    mt-1.5
                    h-2
                    w-full
                    rounded-full
                    bg-slate-100
                  "
                >
                  <div
                    className="
                      h-2
                      w-full
                      rounded-full
                      bg-gradient-to-r
                      from-blue-500
                      to-blue-600
                    "
                  />
                </div>
              </div>

              {/* ================= EXISTING TOOLS ================= */}
              <div>
                <div
                  className="
                    flex
                    items-center
                    justify-between
                    font-body
                    text-xs
                  "
                >
                  <span
                    className="
                      flex
                      items-center
                      gap-1
                      text-slate-500
                    "
                  >
                    <Ban className="h-3 w-3" />

                    Most existing tools
                  </span>

                  <span className="font-medium text-[#0B1B59]">
                    8 classes
                  </span>
                </div>

                {/* Coverage Bar */}
                <div
                  className="
                    mt-1.5
                    h-2
                    w-full
                    rounded-full
                    bg-slate-100
                  "
                >
                  <div
                    className="
                      h-2
                      w-[30%]
                      rounded-full
                      bg-slate-300
                    "
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================
          FULL-WIDTH CLINICAL DISCLAIMER
      ========================================================= */}
      <div
        className="
          relative
          mx-auto
          mt-7
          flex
          w-full
          max-w-[1090px]
          items-start
          gap-3
          rounded-2xl
          bg-blue-50/60
          p-4
          ring-1
          ring-blue-100
        "
      >
        {/* Disclaimer Icon */}
        <AlertCircle
          className="
            mt-0.5
            h-5
            w-5
            shrink-0
            text-blue-600
          "
          strokeWidth={1.75}
        />

        {/* Disclaimer Text */}
        <p
          className="
            font-body
            text-sm
            font-normal
            leading-6
            text-slate-600
          "
        >
          A decision support tool, not a replacement for clinical judgment.
          Every prediction is meant to assist, not override, the physician.
        </p>
      </div>
    </section>
  );
}