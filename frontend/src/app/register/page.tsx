
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  User,
  Mail,
  Building2,
  MapPin,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ChevronDown,
} from "lucide-react";

import Navbar from "@/components/Navbar";

// ============================================================
// FORM DATA TYPE
// ============================================================

type FormState = {
  fullName: string;
  email: string;
  institution: string;
  city: string;
  specialization: string;
  password: string;
  confirmPassword: string;
  agreed: boolean;
};

// ============================================================
// REGISTER PAGE
// ============================================================

export default function RegisterPage() {
  // ==========================================================
  // PASSWORD VISIBILITY STATES
  // ==========================================================

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [passwordError, setPasswordError] = useState("");

  // ==========================================================
  // FORM STATUS STATES
  // ==========================================================

  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isFormRestored, setIsFormRestored] = useState(false);

  // ==========================================================
  // REGISTRATION FORM STATE
  // ==========================================================

  const [form, setForm] = useState<FormState>({
    fullName: "",
    email: "",
    institution: "",
    city: "",
    specialization: "",
    password: "",
    confirmPassword: "",
    agreed: false,
  });

  // ==========================================================
  // RESTORE SAVED FORM DATA
  // ==========================================================

  useEffect(() => {
    const savedForm = sessionStorage.getItem("registrationForm");

    if (savedForm) {
      try {
        setForm(JSON.parse(savedForm));
      } catch (error) {
        console.error("Unable to restore registration form:", error);
      }
    }

    setIsFormRestored(true);
  }, []);

  // ==========================================================
  // SAVE FORM DATA TEMPORARILY
  // ==========================================================

  useEffect(() => {
    if (!isFormRestored) return;

    sessionStorage.setItem("registrationForm", JSON.stringify(form));
  }, [form, isFormRestored]);

  // ==========================================================
  // HANDLE INPUT CHANGES
  // ==========================================================

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;

    // Checkbox values use "checked"; other fields use "value"
    const checked = (e.target as HTMLInputElement).checked;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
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

    // Clear previous general error
    if (errorMessage) {
      setErrorMessage("");
    }
  };

  // ==========================================================
  // HANDLE FORM SUBMISSION
  // ==========================================================

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Clear any previous error
    setErrorMessage("");

    // ----------------------------------------------------------
    // CLIENT-SIDE PASSWORD VALIDATION
    // ----------------------------------------------------------

    if (passwordError) {
      return;
    }

    // ----------------------------------------------------------
    // CLIENT-SIDE PASSWORD MATCH VALIDATION
    // ----------------------------------------------------------

    if (form.password !== form.confirmPassword) {
      setErrorMessage("Passwords do not match.");
      return;
    }

    // ----------------------------------------------------------
    // TERMS & PRIVACY VALIDATION
    // ----------------------------------------------------------

    if (!form.agreed) {
      setErrorMessage(
        "Please agree to the Terms and Privacy Policy before registering."
      );
      return;
    }

    // Show loading state while communicating with backend
    setIsLoading(true);

    try {
      // ========================================================
      // SEND REGISTRATION DATA TO PYTHON / FASTAPI BACKEND
      // ========================================================

      const response = await fetch("http://localhost:8000/register", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        // Send only the fields required by the backend
        body: JSON.stringify({
          fullName: form.fullName,
          email: form.email,
          institution: form.institution,
          // city: form.city,
          specialization: form.specialization,
          password: form.password,
        }),
      });

      // Convert backend response into JSON
      const data = await response.json();

      // ========================================================
      // SUCCESS RESPONSE
      // ========================================================

      if (response.ok) {
        console.log("Register success:", data);

        // Save registration details for the Profile page
        localStorage.setItem(
          "user",
          JSON.stringify({
            fullName: form.fullName,
            email: form.email,
            hospital: form.institution,
            institution: form.institution,
            city: form.city,
            specialization: form.specialization,
          })
        );

        // Clear temporary registration form data after success
        sessionStorage.removeItem("registrationForm");

        window.location.href = "/login";

        // This can be enabled once the backend integration is complete
        // Redirect the user to the login page after successful registration.
        //
        // Example:
        // window.location.href = "/login";
      } else {
        // ======================================================
        // BACKEND VALIDATION / REGISTRATION ERROR
        // ======================================================

        // FastAPI can return "detail" as a plain string (our own errors)
        // or as a list (automatic validation errors), so only show it
        // directly when it is a string.
        setErrorMessage(
          typeof data.detail === "string"
            ? data.detail
            : "Registration failed. Please try again."
        );
      }
    } catch (error) {
      // ========================================================
      // NETWORK / BACKEND CONNECTION ERROR
      // ========================================================

      console.error("Network error:", error);

      setErrorMessage(
        "Unable to reach the server. Please try again later."
      );
    } finally {
      // Stop loading state after request finishes
      setIsLoading(false);
    }
  };

  // ============================================================
  // PAGE UI
  // ============================================================

  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-b from-[#f5f8fd] to-white">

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
          REGISTER AREA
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
        {/* ====================================================
            REGISTER CARD
        ==================================================== */}

        <div className="relative w-full max-w-[620px]">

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

            {/* =================================================
                TRUST BADGE
            ================================================= */}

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

              Secure Doctor Registration
            </div>

            {/* =================================================
                PAGE HEADING
            ================================================= */}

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
              Create Your Account
            </h1>

            <p className="mb-7 text-sm leading-6 text-gray-500">
              Join medical professionals using AI-powered GI diagnostics.
            </p>

            {/* =================================================
                ERROR MESSAGE
            ================================================= */}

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

            {/* =================================================
                REGISTRATION FORM
            ================================================= */}

            <form onSubmit={handleSubmit} className="space-y-4">

              {/* =================================================
                  FULL NAME
              ================================================= */}

              <div>
                <label
                  htmlFor="fullName"
                  className="mb-1 block text-sm font-medium text-gray-700"
                >
                  Full Name
                </label>

                <div className="relative">

                  <User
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
                    id="fullName"
                    type="text"
                    name="fullName"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="Dr. Jane Smith"
                    autoComplete="name"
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

              {/* =================================================
                  EMAIL
              ================================================= */}

              <div>
                <label
                  htmlFor="email"
                  className="mb-1 block text-sm font-medium text-gray-700"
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

              {/* =================================================
                  HOSPITAL / INSTITUTION
              ================================================= */}

              <div>
                <label
                  htmlFor="institution"
                  className="mb-1 block text-sm font-medium text-gray-700"
                >
                  Hospital / Institution
                </label>

                <div className="relative">

                  <Building2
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
                    id="institution"
                    type="text"
                    name="institution"
                    value={form.institution}
                    onChange={handleChange}
                    placeholder="City General Hospital"
                    autoComplete="organization"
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

              {/* =================================================
                  CITY
              ================================================= */}

              <div>
                <label
                  htmlFor="city"
                  className="mb-1 block text-sm font-medium text-gray-700"
                >
                  City
                </label>

                <div className="relative">

                  <MapPin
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
                    id="city"
                    type="text"
                    name="city"
                    value={form.city}
                    onChange={handleChange}
                    placeholder="Islamabad"
                    autoComplete="address-level2"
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

              {/* =================================================
                  SPECIALIZATION
              ================================================= */}

              <div>
                <label
                  htmlFor="specialization"
                  className="mb-1 block text-sm font-medium text-gray-700"
                >
                  Specialization
                </label>

                <div className="relative">

                  <select
                    id="specialization"
                    name="specialization"
                    value={form.specialization}
                    onChange={handleChange}
                    required
                    className="
                      w-full
                      appearance-none
                      rounded-lg
                      border
                      border-gray-200
                      bg-gray-50/50
                      px-3
                      py-2.5
                      pr-10
                      text-sm
                      text-gray-900
                      transition-all
                      focus:border-blue-500
                      focus:bg-white
                      focus:outline-none
                      focus:ring-2
                      focus:ring-blue-500/20
                    "
                  >
                    <option value="" disabled>
                      Select your specialization
                    </option>

                    <option value="gastroenterologist">
                      Gastroenterologist
                    </option>

                    <option value="general-physician">
                      General Physician
                    </option>

                    <option value="radiologist">
                      Radiologist
                    </option>

                    <option value="surgeon">
                      Surgeon
                    </option>

                    <option value="other">
                      Other
                    </option>
                  </select>

                  {/* CUSTOM DROPDOWN ARROW */}

                  <ChevronDown
                    className="
                      pointer-events-none
                      absolute
                      right-3
                      top-1/2
                      h-4
                      w-4
                      -translate-y-1/2
                      text-gray-500
                    "
                  />

                </div>
              </div>

              {/* =================================================
                  PASSWORD
              ================================================= */}

              <div>
                <label
                  htmlFor="password"
                  className="mb-1 block text-sm font-medium text-gray-700"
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
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="At least 8 characters"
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

                  {/* SHOW / HIDE PASSWORD */}

                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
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

                {/* PASSWORD REQUIREMENT ERROR */}

                {passwordError && (
                  <p className="mt-1.5 text-xs text-red-600">
                    {passwordError}
                  </p>
                )}
              </div>

              {/* =================================================
                  CONFIRM PASSWORD
              ================================================= */}

              <div>
                <label
                  htmlFor="confirmPassword"
                  className="mb-1 block text-sm font-medium text-gray-700"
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
                    type={showConfirm ? "text" : "password"}
                    name="confirmPassword"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    placeholder="Re-enter your password"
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

                  {/* SHOW / HIDE CONFIRM PASSWORD */}

                  <button
                    type="button"
                    onClick={() => setShowConfirm((s) => !s)}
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
                      showConfirm
                        ? "Hide confirm password"
                        : "Show confirm password"
                    }
                  >
                    {showConfirm ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>

                </div>
              </div>

              {/* =================================================
                  TERMS AND PRIVACY POLICY
              ================================================= */}

              <label className="flex items-start gap-2 pt-1 text-sm text-gray-600">

                <input
                  type="checkbox"
                  name="agreed"
                  checked={form.agreed}
                  onChange={handleChange}
                  required
                  className="
                    mt-0.5
                    h-4
                    w-4
                    shrink-0
                    rounded
                    border-gray-300
                    text-blue-600
                    focus:ring-blue-500
                  "
                />

                <span>
                  I agree to the{" "}
                  <Link
                    href="/terms"
                    className="text-blue-600 hover:underline"
                  >
                    Terms
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/privacy"
                    className="text-blue-600 hover:underline"
                  >
                    Privacy Policy
                  </Link>
                </span>

              </label>

              {/* =================================================
                  REGISTER BUTTON
              ================================================= */}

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
                {isLoading ? "Registering..." : "Register"}

                {!isLoading && (
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                )}
              </button>

            </form>

            {/* =================================================
                LOGIN LINK
            ================================================= */}

            <p className="mt-6 text-center text-sm text-gray-500">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-semibold text-blue-600 hover:underline"
              >
                Login
              </Link>
            </p>

          </div>
        </div>
      </section>
    </main>
  );
}