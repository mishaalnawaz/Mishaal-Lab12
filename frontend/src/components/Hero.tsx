"use client";

import Link from "next/link";
import Image from "next/image";
import {
  FileText,
  Share2,
  ShieldCheck,
  Lock,
  ArrowRight,
} from "lucide-react";

export default function Hero() {
  // Smoothly scroll to the About section when Learn More is clicked
  const handleLearnMoreClick = (
    e: React.MouseEvent<HTMLAnchorElement>
  ) => {
    e.preventDefault();

    const targetElement = document.getElementById("about");

    if (targetElement) {
      const navbarHeight = 84;
      const extraBuffer = 16;

      const targetPosition =
        targetElement.getBoundingClientRect().top +
        window.scrollY -
        (navbarHeight + extraBuffer);

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      className="
        relative
        overflow-hidden
        bg-gradient-to-b from-[#f5f8fd] to-white
        px-6
        lg:px-8
        pb-8
        -mt-[84px]
        pt-[120px]
      "
    >
      {/* ================= BACKGROUND GLOW ================= */}
      <div
        className="
          pointer-events-none
          absolute
          -top-20
          -right-20
          h-[500px]
          w-[500px]
          rounded-full
          bg-blue-100/40
          blur-3xl
        "
      />

      {/* ================= MAIN HERO ================= */}
      <div
        className="
          relative
          mx-auto
          grid
          w-full
          max-w-[1090px]
          grid-cols-1
          items-center
          gap-8
          md:grid-cols-2
        "
      >
        {/* ================= LEFT CONTENT ================= */}
        <div className="relative z-10">

          {/* Small Badge */}
          <div
            className="
              mb-5
              inline-flex
              items-center
              gap-2
              rounded-full
              border
              border-blue-100
              bg-blue-50
              px-4
              py-2
              text-xs
              font-medium
              text-blue-700
              shadow-sm
              font-body
            "
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-500" />
            </span>

            AI-Powered Healthcare
          </div>

          {/* Main Hero Heading - Poppins */}
          <h1
            className="
              mb-5
              max-w-[650px]
              font-heading
              text-[3.15rem]
              font-bold
              leading-[1.08]
              tracking-tight
              md:text-[3.2rem]
              lg:text-[3.35rem]
            "
          >
            <span className="block text-[#0B1B59]">
              AI-Powered
            </span>

            <span
              className="
                block
                bg-gradient-to-r
                from-blue-600
                to-blue-500
                bg-clip-text
                text-transparent
              "
            >
              Gastrointestinal
            </span>

            <span className="block text-[#0B1B59]">
              Disease Detection
            </span>
          </h1>

          {/* Hero Description - Inter */}
          <p
            className="
              mb-7
              max-w-[500px]
              font-body
              text-[15px]
              font-medium
              leading-7
              text-gray-600
            "
          >
            EndoVision AI helps doctors detect{" "}
            <span className="font-semibold text-[#0B1B59]">
              gastrointestinal diseases
            </span>{" "}
            from endoscopic images using advanced deep learning for faster and
            more informed decisions.
          </p>

          {/* Hero Buttons - Inter */}
          <div className="flex gap-3 font-body">

            {/* Get Started Button */}
            <Link
              href="/register"
              className="
                group
                flex
                items-center
                gap-2
                rounded-lg
                bg-gradient-to-r
                from-blue-600
                to-blue-500
                px-6
                py-3.5
                text-sm
                font-semibold
                text-white
                shadow-lg
                shadow-blue-600/25
                transition-all
                duration-200
                hover:-translate-y-0.5
                hover:from-blue-700
                hover:to-blue-600
                hover:shadow-xl
                hover:shadow-blue-600/30
              "
            >
              Get Started

              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

            {/* Learn More Button */}
            <a
              href="#about"
              onClick={handleLearnMoreClick}
              className="
                rounded-lg
                border
                border-gray-200
                bg-white
                px-6
                py-3.5
                text-sm
                font-semibold
                text-gray-700
                transition-all
                hover:border-blue-300
                hover:bg-blue-50/50
                hover:text-blue-600
              "
            >
              Learn More
            </a>
          </div>
        </div>

        {/* ================= RIGHT VISUAL ================= */}
        <div
          className="
            relative
            flex
            h-[410px]
            items-center
            justify-center
            md:h-[440px]
          "
        >
          {/* Outer Circle */}
          <div
            className="
              absolute
              h-[500px]
              w-[500px]
              -translate-x-10
              rounded-full
              bg-blue-50
            "
          />

          {/* Middle Circle */}
          <div
            className="
              absolute
              h-[420px]
              w-[420px]
              -translate-x-7
              rounded-full
              bg-gradient-to-br
              from-blue-200/80
              to-blue-300/50
            "
          />

          {/* Main Image Circle */}
          <div
            className="
              relative
              z-10
              h-[375px]
              w-[375px]
              overflow-hidden
              rounded-full
              border-[6px]
              border-white
              shadow-[0_20px_60px_-15px_rgba(37,99,235,0.35)]
            "
          >
            <Image
              src="/endoscope-image.png"
              alt="Endoscopic imaging of gastrointestinal tract"
              fill
              sizes="375px"
              className="object-cover"
              priority
            />
          </div>

          {/* Dotted Decoration */}
          <div
            className="
              absolute
              right-2
              top-10
              z-20
              grid
              grid-cols-4
              gap-2
            "
          >
            {Array.from({ length: 16 }).map((_, i) => (
              <span
                key={i}
                className="h-1 w-1 rounded-full bg-blue-300"
              />
            ))}
          </div>

          {/* Decorative Dots */}
          <span className="absolute left-5 top-[30%] z-20 h-2.5 w-2.5 rounded-full bg-blue-400" />

          <span className="absolute bottom-8 left-16 z-20 h-2 w-2 rounded-full bg-blue-300" />
        </div>
      </div>

      {/* ================= FEATURE CARDS ================= */}
      <div
        className="
          relative
          mx-auto
          mt-15
          grid
          w-full
          max-w-[1090px]
          grid-cols-1
          gap-4
          sm:grid-cols-2
          lg:grid-cols-4
        "
      >
        <FeatureCard
          icon={<FileText className="text-blue-600" size={19} />}
          title="AI-Powered Classification"
          description="Multi-class detection of GI diseases with high accuracy."
        />

        <FeatureCard
          icon={<Share2 className="text-blue-600" size={19} />}
          title="Explainable AI"
          description="Grad-CAM visualizations for transparent and trustworthy results."
        />

        <FeatureCard
          icon={<ShieldCheck className="text-blue-600" size={19} />}
          title="Clinical Decision Support"
          description="Helps doctors make faster and confident decisions."
        />

        <FeatureCard
          icon={<Lock className="text-blue-600" size={19} />}
          title="Secure & Reliable"
          description="Your data is secure and predictions are stored safely."
        />
      </div>
    </section>
  );
}

/* ================= FEATURE CARD ================= */

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div
      className="
        group
        rounded-xl
        border
        border-gray-100
        bg-white
        p-4
        shadow-[0_8px_25px_rgba(59,130,246,0.10)]
        transition-all
        duration-300
        hover:-translate-y-1
        hover:border-blue-100
        hover:shadow-xl
        hover:shadow-blue-600/10
      "
    >
      {/* Feature Icon */}
      <div
        className="
          mb-3
          flex
          h-9
          w-9
          items-center
          justify-center
          rounded-lg
          bg-blue-50
          transition-colors
          group-hover:bg-blue-100
        "
      >
        {icon}
      </div>

      {/* Feature Title - Poppins */}
      <h3
        className="
          mb-1.5
          font-heading
          text-[14px]
          font-semibold
          text-gray-900
        "
      >
        {title}
      </h3>

      {/* Feature Description - Inter */}
      <p
        className="
          font-body
          text-[13px]
          leading-6
          text-gray-500
        "
      >
        {description}
      </p>
    </div>
  );
}