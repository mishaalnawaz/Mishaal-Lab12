
"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Montserrat } from "next/font/google";

// ============================================================
// BRAND FONT
// ============================================================

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

// ============================================================
// NAVIGATION ITEMS
// ============================================================

const navItems = [
  {
    label: "Home",
    href: "/",
    key: "home",
  },
  {
    label: "How It Works",
    href: "/#how-it-works",
    key: "how-it-works",
  },
  {
    label: "About",
    href: "/#about",
    key: "about",
  },
  {
    label: "Services",
    href: "/#services",
    key: "services",
  },
];

// ============================================================
// NAVBAR PROPS
// ============================================================

interface NavbarProps {
  transparent?: boolean;
}

// ============================================================
// NAVBAR
// ============================================================

export default function Navbar({
  transparent = false,
}: NavbarProps) {
  const router = useRouter();
  const pathname = usePathname();

  // ==========================================================
  // STATES
  // ==========================================================

  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // ==========================================================
  // HOME PAGE CHECK
  // ==========================================================

  const isHomePage = pathname === "/";

  // ==========================================================
  // NAVBAR SCROLL STATE
  // ==========================================================

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // ==========================================================
  // CLOSE MOBILE MENU ON ROUTE CHANGE
  // ==========================================================

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  // ==========================================================
  // ACTIVE SECTION DETECTION
  // ONLY ON HOME PAGE
  // ==========================================================

  useEffect(() => {
    if (!isHomePage) {
      setActiveSection("home");
      return;
    }

    const handleSectionChange = () => {
      // At the very top = Home
      if (window.scrollY < 100) {
        setActiveSection("home");
        return;
      }

      const sections = navItems
        .filter((item) => item.key !== "home")
        .map((item) => document.getElementById(item.key))
        .filter(
          (section): section is HTMLElement =>
            section !== null
        );

      let currentSection = "home";

      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();

        if (rect.top <= 150) {
          currentSection = section.id;
        }
      });

      setActiveSection(currentSection);
    };

    handleSectionChange();

    window.addEventListener("scroll", handleSectionChange, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleSectionChange);
    };
  }, [isHomePage]);

  // ==========================================================
  // HANDLE HASH WHEN ARRIVING ON HOME
  //
  // Example:
  // /register -> click About -> /#about
  //
  // After Home loads, this effect finds #about and scrolls
  // there smoothly. Instead of a fixed timeout, it keeps
  // retrying via requestAnimationFrame until the section is
  // actually mounted in the DOM.
  // ==========================================================

  useEffect(() => {
    if (!isHomePage) return;

    const hash = window.location.hash.replace("#", "");

    if (!hash) return;

    let attempts = 0;
    const maxAttempts = 60; // ~2 seconds worth of retries
    let rafId: number | null = null;
    let cancelled = false;

    const scrollToSection = (section: HTMLElement) => {
      const navbarHeight = 72;

      const sectionTop =
        section.getBoundingClientRect().top +
        window.scrollY -
        navbarHeight;

      setActiveSection(hash);

      window.scrollTo({
        top: sectionTop,
        behavior: "smooth",
      });
    };

    // Keep checking until the section actually exists in the DOM.
    // Home page content (especially images) may not be mounted yet
    // right after navigating from another page.
    const tryScroll = () => {
      if (cancelled) return;

      const section = document.getElementById(hash);

      if (section) {
        scrollToSection(section);
        return;
      }

      attempts += 1;

      if (attempts < maxAttempts) {
        rafId = window.requestAnimationFrame(tryScroll);
      }
    };

    tryScroll();

    return () => {
      cancelled = true;

      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [isHomePage]);

  // ==========================================================
  // HANDLE HASH CHANGES
  // ==========================================================

  useEffect(() => {
    if (!isHomePage) return;

    const handleHashChange = () => {
      const hash = window.location.hash.replace("#", "");

      if (!hash) return;

      const section = document.getElementById(hash);

      if (!section) return;

      const navbarHeight = 72;

      const sectionTop =
        section.getBoundingClientRect().top +
        window.scrollY -
        navbarHeight;

      setActiveSection(hash);

      window.scrollTo({
        top: sectionTop,
        behavior: "smooth",
      });
    };

    window.addEventListener("hashchange", handleHashChange);

    return () => {
      window.removeEventListener(
        "hashchange",
        handleHashChange
      );
    };
  }, [isHomePage]);

  // ==========================================================
  // NAVIGATION HANDLER
  // ==========================================================

  const handleNavigation = (id: string) => {
    // Always close mobile menu
    setIsMobileMenuOpen(false);

    // ========================================================
    // HOME
    // ========================================================

    if (id === "home") {
      setActiveSection("home");

      if (isHomePage) {
        // Remove hash
        window.history.replaceState(null, "", "/");

        window.scrollTo({
          top: 0,
          behavior: "smooth",
        });
      } else {
        // Go to Home
        router.push("/");
      }

      return;
    }

    // ========================================================
    // SECTION NAVIGATION ON HOME
    // ========================================================

    if (isHomePage) {
      const section = document.getElementById(id);

      if (!section) return;

      setActiveSection(id);

      const navbarHeight = 72;

      const sectionTop =
        section.getBoundingClientRect().top +
        window.scrollY -
        navbarHeight;

      // Update URL without reloading page
      window.history.pushState(null, "", `/#${id}`);

      window.scrollTo({
        top: sectionTop,
        behavior: "smooth",
      });

      return;
    }

    // ========================================================
    // SECTION NAVIGATION FROM OTHER PAGES
    //
    // REGISTER
    // LOGIN
    // FORGOT PASSWORD
    // NEW PASSWORD
    //
    // DIRECTLY navigate to Home + requested hash.
    // ========================================================

    router.push(`/#${id}`, { scroll: false });
  };

  // ============================================================
  // LOGO CLICK
  // ============================================================

  const handleLogoClick = () => {
    setIsMobileMenuOpen(false);
    setActiveSection("home");

    if (isHomePage) {
      window.history.replaceState(null, "", "/");

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    } else {
      router.push("/");
    }
  };

  // ============================================================
  // NAVBAR UI
  // ============================================================

  return (
    <header
      className={`
        fixed
        left-0
        right-0
        top-0
        z-50
        w-full
        transition-all
        duration-300
        ease-in-out
        ${
          isScrolled
            ? "bg-white/95 shadow-sm backdrop-blur-md"
            : transparent
              ? "bg-transparent"
              : "bg-transparent"
        }
      `}
    >
      {/* ======================================================
          MAIN NAVIGATION
      ====================================================== */}

      <nav
        className={`
          mx-auto
          flex
          w-full
          max-w-[1280px]
          items-center
          justify-between
          px-6
          transition-all
          duration-300
          lg:px-6
          ${isScrolled ? "h-[64px]" : "h-[72px]"}
        `}
      >
        {/* ====================================================
            LOGO + BRAND
        ==================================================== */}

        <button
          type="button"
          onClick={handleLogoClick}
          aria-label="Go to home"
          className="
            -ml-2
            flex
            shrink-0
            items-center
            gap-0
          "
        >
          <Image
            src="/logo.png"
            alt="EndoVision AI Logo"
            width={65}
            height={65}
            priority
            className="
              h-[65px]
              w-[65px]
              shrink-0
              object-contain
            "
          />

          <div
            className={`
              ${montserrat.className}
              -ml-[9px]
              flex
              items-center
              whitespace-nowrap
              leading-none
            `}
          >
            <span
              className="
                text-[26px]
                font-extrabold
                tracking-[-1.3px]
                text-[#123B63]
              "
            >
              Endo
            </span>

            <span
              className="
                text-[26px]
                font-extrabold
                tracking-[-0.8px]
                text-[#246BFF]
              "
            >
              Vision
            </span>

            <span
              className="
                ml-[6px]
                text-[26px]
                font-extrabold
                tracking-[-1.3px]
                text-[#123B63]
              "
            >
              AI
            </span>
          </div>
        </button>

        {/* ====================================================
            DESKTOP NAVIGATION
        ==================================================== */}

        <div className="hidden items-center gap-9 lg:flex">
          {navItems.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() =>
                handleNavigation(item.key)
              }
              className={`
                whitespace-nowrap
                py-2
                font-body
                text-[16px]
                font-semibold
                transition-colors
                duration-200
                ${
                  activeSection === item.key
                    ? "text-blue-600"
                    : "text-slate-600 hover:text-blue-600"
                }
              `}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* ====================================================
            DESKTOP AUTH BUTTONS
        ==================================================== */}

        <div className="hidden items-center gap-3 lg:flex">
          {/* LOGIN */}

          <Link
            href="/login"
            className="
              flex
              h-[42px]
              min-w-[82px]
              items-center
              justify-center
              rounded-xl
              border
              border-blue-200
              bg-white/70
              px-4
              font-body
              text-[15px]
              font-semibold
              text-blue-600
              transition-all
              duration-200
              hover:border-blue-400
              hover:bg-blue-50
            "
          >
            Login
          </Link>

          {/* REGISTER */}

          <Link
            href="/register"
            onClick={() => {
              sessionStorage.removeItem("registrationForm");
            }}
            className="
              flex
              h-[42px]
              min-w-[100px]
              items-center
              justify-center
              rounded-xl
              bg-blue-600
              px-5
              font-body
              text-[15px]
              font-semibold
              text-white
              shadow-md
              shadow-blue-200
              transition-all
              duration-200
              hover:bg-blue-700
            "
          >
            Register
          </Link>
        </div>

        {/* ====================================================
            MOBILE MENU BUTTON
        ==================================================== */}

        <button
          type="button"
          onClick={() =>
            setIsMobileMenuOpen((prev) => !prev)
          }
          aria-label={
            isMobileMenuOpen
              ? "Close menu"
              : "Open menu"
          }
          aria-expanded={isMobileMenuOpen}
          className="
            flex
            items-center
            justify-center
            rounded-lg
            p-2
            text-slate-700
            transition
            hover:bg-slate-100
            lg:hidden
          "
        >
          {isMobileMenuOpen ? (
            <X size={25} />
          ) : (
            <Menu size={25} />
          )}
        </button>
      </nav>

      {/* ======================================================
          MOBILE MENU
      ====================================================== */}

      {isMobileMenuOpen && (
        <div
          className="
            border-t
            border-slate-100
            bg-white
            px-6
            py-5
            shadow-lg
            lg:hidden
          "
        >
          <div className="flex flex-col gap-4">

            {/* MOBILE NAVIGATION */}

            {navItems.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() =>
                  handleNavigation(item.key)
                }
                className={`
                  font-body
                  text-left
                  text-[16px]
                  font-semibold
                  transition-colors
                  ${
                    activeSection === item.key
                      ? "text-blue-600"
                      : "text-slate-600 hover:text-blue-600"
                  }
                `}
              >
                {item.label}
              </button>
            ))}

            {/* ==================================================
                MOBILE AUTH BUTTONS
            ================================================== */}

            <div
              className="
                mt-2
                flex
                gap-3
                border-t
                border-slate-100
                pt-4
              "
            >
              {/* LOGIN */}

              <Link
                href="/login"
                onClick={() =>
                  setIsMobileMenuOpen(false)
                }
                className="
                  flex
                  h-11
                  flex-1
                  items-center
                  justify-center
                  rounded-xl
                  border
                  border-blue-200
                  font-body
                  font-semibold
                  text-blue-600
                  transition
                  hover:bg-blue-50
                "
              >
                Login
              </Link>

              {/* REGISTER */}

              <Link
                href="/register"
                onClick={() => {
                  sessionStorage.removeItem("registrationForm");
                  setIsMobileMenuOpen(false);
                }}
                className="
                  flex
                  h-11
                  flex-1
                  items-center
                  justify-center
                  rounded-xl
                  bg-blue-600
                  font-body
                  font-semibold
                  text-white
                  transition
                  hover:bg-blue-700
                "
              >
                Register
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

