"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
} from "lucide-react";

import Navbar from "@/components/Navbar";

// ============================================================
// LOGIN FORM TYPE
// ============================================================

type LoginForm = {
  email: string;
  password: string;
};

export default function LoginPage() {
  // ============================================================
  // STATE
  // ============================================================

  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const [form, setForm] = useState<LoginForm>({
    email: "",
    password: "",
  });

  // ============================================================
  // HANDLE INPUT CHANGES
  // ============================================================

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errorMessage) {
      setErrorMessage("");
    }

    if (successMessage) {
      setSuccessMessage("");
    }
  };

  // ============================================================
  // HANDLE LOGIN
  // ============================================================

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setErrorMessage("");
    setSuccessMessage("");

    // Client-side validation
    if (!form.email.trim()) {
      setErrorMessage("Please enter your email address.");
      return;
    }

    if (!form.password) {
      setErrorMessage("Please enter your password.");
      return;
    }

    setIsLoading(true);

    try {
      // ========================================================
      // BACKEND LOGIN REQUEST
      // ========================================================

      const response = await fetch(
        "http://localhost:8000/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: form.email.trim(),
            password: form.password,
          }),
        }
      );

      const data = await response.json();

      // ========================================================
      // HANDLE LOGIN RESPONSE
      // ========================================================

      if (response.ok) {
        console.log("Login success:", data);

        // Token save karo
        localStorage.setItem("access_token", data.access_token);

        // Existing registration data ko preserve karo
        const existingUserRaw = localStorage.getItem("user");
        const existingUser = existingUserRaw
          ? JSON.parse(existingUserRaw)
          : {};

        localStorage.setItem(
          "user",
          JSON.stringify({
            ...existingUser,
            ...data.user,
          })
        );

        // Homepage pe redirect
        window.location.href = "/dashboard";
      } else {
        setErrorMessage(
          data.message ||
            data.detail ||
            "Invalid email or password. Please try again."
        );
      }
    } catch (error) {
      console.error("Login error:", error);

      setErrorMessage(
        "Unable to reach the server. Please try again later."
      );
    } finally {
      setIsLoading(false);
    }
  };

  // ============================================================
  // PAGE UI
  // ============================================================

  return (
    <main
      className="
        relative
        min-h-screen
        overflow-hidden
        bg-gradient-to-b
        from-[#f5f8fd]
        to-white
      "
    >
      {/* ======================================================
          NAVBAR
      ====================================================== */}

      <Navbar transparent />

      {/* ======================================================
          BACKGROUND DECORATION
      ====================================================== */}

      <div
        className="
          pointer-events-none
          absolute
          -right-24
          top-20
          h-[500px]
          w-[500px]
          rounded-full
          bg-blue-100/40
          blur-3xl
        "
      />

      <div
        className="
          pointer-events-none
          absolute
          -bottom-32
          -left-32
          h-[400px]
          w-[400px]
          rounded-full
          bg-blue-50
          blur-3xl
        "
      />

      <div
        className="
          pointer-events-none
          absolute
          left-0
          top-1/3
          h-[200px]
          w-[200px]
          rounded-full
          bg-gradient-to-br
          from-blue-200/30
          to-blue-300/20
          blur-2xl
        "
      />

      {/* ======================================================
          LOGIN SECTION
      ====================================================== */}

      <section
        className="
          relative
          z-10
          flex
          min-h-screen
          items-center
          justify-center
          px-5
          pb-12
          pt-[100px]
          sm:px-6
          sm:pt-[110px]
        "
      >
        <div className="relative w-full max-w-[620px]">

          {/* ==================================================
              LOGIN CARD
          ================================================== */}

          <div
            className="
              rounded-2xl
              border
              border-gray-100
              bg-white/95
              p-7
              shadow-[0_20px_60px_-15px_rgba(37,99,235,0.18)]
              backdrop-blur-sm
              sm:p-9
            "
          >
            {/* Login badge */}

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
                px-3.5
                py-1.5
                text-xs
                font-semibold
                text-blue-700
                shadow-sm
              "
            >
              <span className="relative flex h-2 w-2">
                <span
                  className="
                    absolute
                    inline-flex
                    h-full
                    w-full
                    animate-ping
                    rounded-full
                    bg-blue-400
                    opacity-75
                  "
                />

                <span
                  className="
                    relative
                    inline-flex
                    h-2
                    w-2
                    rounded-full
                    bg-blue-500
                  "
                />
              </span>

              Doctor Login
            </div>

            {/* ==================================================
                LOGIN HEADING
            ================================================== */}

            <h1
              className="
                font-heading
                mb-1
                text-2xl
                font-bold
                tracking-tight
                text-[#0B1B59]
                sm:text-[26px]
              "
            >
              Welcome Back
            </h1>

            <p
              className="
                mb-7
                text-sm
                leading-6
                text-gray-500
              "
            >
              Sign in to access your EndoVision AI dashboard.
            </p>

            {/* ==================================================
                ERROR MESSAGE
            ================================================== */}

            {errorMessage && (
              <div
                role="alert"
                className="
                  mb-4
                  rounded-lg
                  border
                  border-red-100
                  bg-red-50
                  px-4
                  py-2.5
                  text-sm
                  text-red-600
                "
              >
                {errorMessage}
              </div>
            )}

            {/* ==================================================
                SUCCESS MESSAGE
            ================================================== */}

            {successMessage && (
              <div
                role="status"
                className="
                  mb-4
                  rounded-lg
                  border
                  border-green-100
                  bg-green-50
                  px-4
                  py-2.5
                  text-sm
                  text-green-600
                "
              >
                {successMessage}
              </div>
            )}

            {/* ==================================================
                LOGIN FORM
            ================================================== */}

            <form
              onSubmit={handleSubmit}
              className="space-y-4"
            >
              {/* Email */}

              <div>
                <label
                  htmlFor="email"
                  className="
                    mb-1
                    block
                    text-sm
                    font-medium
                    text-gray-700
                  "
                >
                  Email
                </label>

                <div className="relative">
                  <Mail
                    className="
                      pointer-events-none
                      absolute
                      left-3
                      top-1/2
                      h-4
                      w-4
                      -translate-y-1/2
                      text-gray-400
                    "
                  />

                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@hospital.com"
                    autoComplete="email"
                    required
                    className="
                      w-full
                      rounded-lg
                      border
                      border-gray-200
                      bg-gray-50/50
                      py-2.5
                      pl-10
                      pr-3
                      text-sm
                      text-gray-900
                      placeholder-gray-400
                      transition-all
                      focus:border-blue-500
                      focus:bg-white
                      focus:outline-none
                      focus:ring-2
                      focus:ring-blue-500/20
                    "
                  />
                </div>
              </div>

              {/* Password */}

              <div>
                <label
                  htmlFor="password"
                  className="
                    mb-1
                    block
                    text-sm
                    font-medium
                    text-gray-700
                  "
                >
                  Password
                </label>

                <div className="relative">
                  <Lock
                    className="
                      pointer-events-none
                      absolute
                      left-3
                      top-1/2
                      h-4
                      w-4
                      -translate-y-1/2
                      text-gray-400
                    "
                  />

                  <input
                    id="password"
                    type={
                      showPassword
                        ? "text"
                        : "password"
                    }
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    required
                    className="
                      w-full
                      rounded-lg
                      border
                      border-gray-200
                      bg-gray-50/50
                      py-2.5
                      pl-10
                      pr-10
                      text-sm
                      text-gray-900
                      placeholder-gray-400
                      transition-all
                      focus:border-blue-500
                      focus:bg-white
                      focus:outline-none
                      focus:ring-2
                      focus:ring-blue-500/20
                    "
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword((s) => !s)
                    }
                    className="
                      absolute
                      right-3
                      top-1/2
                      -translate-y-1/2
                      text-gray-400
                      transition-colors
                      hover:text-gray-600
                    "
                    aria-label={
                      showPassword
                        ? "Hide password"
                        : "Show password"
                    }
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* ==================================================
                  FORGOT PASSWORD
              ================================================== */}

              <div className="flex justify-end pt-0.5">
                <Link
                  href="/forgot-password"
                  className="
                    text-sm
                    font-medium
                    text-blue-600
                    transition-colors
                    hover:text-blue-700
                    hover:underline
                  "
                >
                  Forgot password?
                </Link>
              </div>

              {/* ==================================================
                  LOGIN BUTTON
              ================================================== */}

              <button
                type="submit"
                disabled={isLoading}
                className="
                  group
                  flex
                  w-full
                  items-center
                  justify-center
                  gap-2
                  rounded-lg
                  bg-gradient-to-r
                  from-blue-600
                  to-blue-500
                  py-3
                  font-semibold
                  text-white
                  shadow-lg
                  shadow-blue-600/25
                  transition-all
                  hover:-translate-y-0.5
                  hover:from-blue-700
                  hover:to-blue-600
                  hover:shadow-xl
                  hover:shadow-blue-600/30
                  disabled:cursor-not-allowed
                  disabled:opacity-60
                "
              >
                {isLoading ? "Signing in..." : "Login"}

                {!isLoading && (
                  <ArrowRight
                    size={16}
                    className="
                      transition-transform
                      group-hover:translate-x-1
                    "
                  />
                )}
              </button>
            </form>

            {/* ==================================================
                REGISTER LINK
            ================================================== */}

            <p
              className="
                mt-5
                text-center
                text-sm
                text-gray-500
              "
            >
              Don't have an account?{" "}

              <Link
                href="/register"
                className="
                  font-semibold
                  text-blue-600
                  hover:underline
                "
              >
                Register
              </Link>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}