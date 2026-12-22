"use client";

import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer
      className="
        relative
        overflow-hidden
        border-t
        border-blue-900/40
        bg-[#0B1B59]
        px-6
        py-8
      "
    >
      {/* ============================================================
          BACKGROUND GLOW
      ============================================================ */}

      <div
        className="
          pointer-events-none
          absolute
          left-1/2
          top-0
          h-48
          w-[500px]
          -translate-x-1/2
          rounded-full
          bg-blue-400/10
          blur-3xl
        "
      />

      {/* ============================================================
          MAIN FOOTER CONTAINER
      ============================================================ */}

      <div
        className="
          relative
          mx-auto
          w-full
          max-w-[1090px]
        "
      >
        {/* ==========================================================
            TOP FOOTER SECTION
        ========================================================== */}

        <div
          className="
            flex
            flex-col
            gap-7
            border-b
            border-white/10
            pb-7
            md:flex-row
            md:items-center
            md:justify-between
          "
        >
          {/* ========================================================
              BRAND SECTION
          ======================================================== */}

          <div
            className="
              flex
              min-w-0
              items-center
              gap-3
            "
          >
            {/* Logo */}

            <div
              className="
                flex
                h-[58px]
                w-[58px]
                shrink-0
                items-center
                justify-center
              "
            >
              <Image
                src="/logo.png"
                alt="EndoVision AI Logo"
                width={250}
                height={250}
                priority
                className="
                  h-[82px]
                  w-[82px]
                  max-w-none
                  shrink-0
                  object-contain
                "
              />
            </div>

            {/* Brand Name + Description */}

            <div className="min-w-0">
              <div className="flex items-center leading-none">
                {/* Endo */}

                <span
                  className="
                    font-heading
                    text-xl
                    font-extrabold
                    tracking-tight
                    text-white
                  "
                >
                  Endo
                </span>

                {/* Vision */}

                <span
                  className="
                    font-heading
                    text-xl
                    font-extrabold
                    tracking-tight
                    text-[#2563EB]
                  "
                >
                  Vision
                </span>

                {/* AI */}

                <span
                  className="
                    ml-1
                    font-heading
                    text-xl
                    font-extrabold
                    tracking-tight
                    text-white
                  "
                >
                  AI
                </span>
              </div>

              {/* Description */}

              <p
                className="
                  mt-1.5
                  font-body
                  text-xs
                  text-blue-100/60
                "
              >
                AI-assisted gastrointestinal disease detection
              </p>
            </div>
          </div>

          {/* ========================================================
              FOOTER LINKS
          ======================================================== */}

          <nav
            className="
              flex
              min-w-0
              flex-wrap
              items-center
              gap-x-6
              gap-y-2
              md:justify-end
            "
          >
            {/* GitHub */}

            <a
              href="https://github.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="
                whitespace-nowrap
                font-body
                text-sm
                font-medium
                text-blue-100/70
                transition-colors
                duration-200
                hover:text-white
              "
            >
              GitHub
            </a>

            {/* Terms & Conditions */}

            <Link
              href="/terms"
              className="
                whitespace-nowrap
                font-body
                text-sm
                font-medium
                text-blue-100/70
                transition-colors
                duration-200
                hover:text-white
              "
            >
              Terms & Conditions
            </Link>

            {/* Privacy Policy */}

            <Link
              href="/privacy"
              className="
                whitespace-nowrap
                font-body
                text-sm
                font-medium
                text-blue-100/70
                transition-colors
                duration-200
                hover:text-white
              "
            >
              Privacy Policy
            </Link>
          </nav>
        </div>

        {/* ==========================================================
            BOTTOM FOOTER SECTION
        ========================================================== */}

        <div
          className="
            flex
            flex-col
            gap-2
            pt-5
            font-body
            text-xs
            text-blue-100/50
            sm:flex-row
            sm:items-center
            sm:justify-between
          "
        >
          {/* Copyright */}

          <p>
            © {new Date().getFullYear()} EndoVision AI. All rights reserved.
          </p>

          {/* Medical Disclaimer */}

          <p className="text-left sm:text-right">
            A decision-support tool, not a replacement for clinical judgment.
          </p>
        </div>
      </div>
    </footer>
  );
}