"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";

import Navbar from "@/components/Navbar";

// ============================================================
// RESET PASSWORD FORM TYPE
// ============================================================

type ResetPasswordForm = {
  email: string;
  password: string;
  confirmPassword: string;
};

export default function ForgotPasswordPage() {
  // ============================================================
  // STATE
  // ============================================================

  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [form, setForm] = useState<ResetPasswordForm>({
    email: "",
    password: "",
    confirmPassword: "",
  });

  // ============================================================
  // HANDLE INPUT CHANGE
  // ============================================================

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Validate password while the user is typing
    if (name === "password") {
      const password = value;
      const missing: string[] = [];

      if (password.length < 8) {
        missing.push("at least 8 characters");
      }

      if (!/[A-Z]/.test(password)) {
        missing.push("a capital letter");
      }

      if (!/[0-9]/.test(password)) {
        missing.push("a number");
      }

      if (!/[^A-Za-z0-9]/.test(password)) {
        missing.push("a special character");
      }

      if (missing.length > 0) {
        const last = missing.pop();
        const list =
          missing.length > 0
            ? `${missing.join(", ")} and ${last}`
            : last;

        setPasswordError(`Password must contain ${list}.`);
      } else {
        setPasswordError("");
      }
    }

    if (errorMessage) {
      setErrorMessage("");
    }

    if (successMessage) {
      setSuccessMessage("");
    }
  };

  // ============================================================
  // HANDLE PASSWORD RESET
  // ============================================================

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setErrorMessage("");
    setSuccessMessage("");

    // ==========================================================
    // CLIENT-SIDE VALIDATION
    // ==========================================================

    if (!form.email.trim()) {
      setErrorMessage("Please enter your email address.");
      return;
    }

    if (!form.password) {
      setErrorMessage("Please enter a new password.");
      return;
    }

    // ----------------------------------------------------------
    // PASSWORD REQUIREMENTS
    // ----------------------------------------------------------

    if (form.password.length < 8) {
      setErrorMessage(
        "Password must be at least 8 characters long."
      );
      return;
    }

    if (!/[A-Z]/.test(form.password)) {
      setErrorMessage(
        "Password must contain at least one capital letter."
      );
      return;
    }

    if (!/[0-9]/.test(form.password)) {
      setErrorMessage(
        "Password must contain at least one number."
      );
      return;
    }

    if (!/[^A-Za-z0-9]/.test(form.password)) {
      setErrorMessage(
        "Password must contain at least one special character."
      );
      return;
    }

    if (!form.confirmPassword) {
      setErrorMessage("Please confirm your new password.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setErrorMessage("Passwords do not match.");
      return;
    }

    setIsLoading(true);

    try {
      // ========================================================
      // BACKEND RESET PASSWORD REQUEST
      // ========================================================

      const response = await fetch(
        "http://localhost:8000/reset-password",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: form.email.trim(),
            new_password: form.password,
          }),
        }
      );

      const data = await response.json();

      // ========================================================
      // HANDLE BACKEND RESPONSE
      // ========================================================

      if (response.ok) {
        setSuccessMessage(
          data.message ||
            "Your password has been reset successfully."
        );

        setForm((prev) => ({
          ...prev,
          password: "",
          confirmPassword: "",
        }));

        setPasswordError("");

        setTimeout(() => {
          window.location.href = "/login";
        }, 1500);
      } else {
        setErrorMessage(
          data.message ||
            data.detail ||
            "Unable to reset your password. Please try again."
        );
      }
    } catch (error) {
      console.error("Reset password error:", error);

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
          RESET PASSWORD SECTION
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
              RESET PASSWORD CARD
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

            {/* ==================================================
                PAGE BADGE
            ================================================== */}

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
              {/* Same blinking dot as Login/Register */}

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

              Password Recovery
            </div>

            {/* ==================================================
                HEADING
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
              Reset Your Password
            </h1>

            <p
              className="
                mb-7
                text-sm
                leading-6
                text-gray-500
              "
            >
              Enter your registered email and create a new
              password for your EndoVision account.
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
                  leading-5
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
                  leading-5
                  text-green-600
                "
              >
                {successMessage}
              </div>
            )}

            {/* ==================================================
                RESET PASSWORD FORM
            ================================================== */}

            <form
              onSubmit={handleSubmit}
              className="space-y-4"
            >

              {/* ==================================================
                  EMAIL
              ================================================== */}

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

              {/* ==================================================
                  NEW PASSWORD
              ================================================== */}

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
                  New Password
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
                      showPassword ? "text" : "password"
                    }
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Enter new password"
                    autoComplete="new-password"
                    minLength={8}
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
                      setShowPassword((prev) => !prev)
                    }
                    aria-label={
                      showPassword
                        ? "Hide password"
                        : "Show password"
                    }
                    className="
                      absolute
                      right-3
                      top-1/2
                      -translate-y-1/2
                      text-gray-400
                      transition-colors
                      hover:text-blue-600
                    "
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>

                {/* PASSWORD REQUIREMENT ERROR */}

                {passwordError && (
                  <p className="mt-1.5 text-xs text-red-600">
                    {passwordError}
                  </p>
                )}
              </div>

              {/* ==================================================
                  CONFIRM PASSWORD
              ================================================== */}

              <div>
                <label
                  htmlFor="confirmPassword"
                  className="
                    mb-1
                    block
                    text-sm
                    font-medium
                    text-gray-700
                  "
                >
                  Confirm Password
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
                    id="confirmPassword"
                    type={
                      showConfirmPassword
                        ? "text"
                        : "password"
                    }
                    name="confirmPassword"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    placeholder="Confirm new password"
                    autoComplete="new-password"
                    minLength={8}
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
                      setShowConfirmPassword(
                        (prev) => !prev
                      )
                    }
                    aria-label={
                      showConfirmPassword
                        ? "Hide password"
                        : "Show password"
                    }
                    className="
                      absolute
                      right-3
                      top-1/2
                      -translate-y-1/2
                      text-gray-400
                      transition-colors
                      hover:text-blue-600
                    "
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* ==================================================
                  SUBMIT BUTTON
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
                {isLoading
                  ? "Resetting Password..."
                  : "Reset Password"}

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
                BACK TO LOGIN
            ================================================== */}

            <div className="mt-5 text-center">
              <Link
                href="/login"
                className="
                  inline-flex
                  items-center
                  gap-1.5
                  text-sm
                  font-medium
                  text-blue-600
                  transition-colors
                  hover:text-blue-700
                  hover:underline
                "
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Login
              </Link>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}
