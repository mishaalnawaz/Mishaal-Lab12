"use client";

import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useSidebar } from "@/components/SidebarContext";
import {
  ArrowLeft,
  Camera,
  History,
  Mail,
  MapPin,
  Menu,
  UserRound,
  Pencil,
  Stethoscope,
  Building2,
  ChevronDown,
  X,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export default function ProfilePage() {
  return (
    <Suspense fallback={null}>
      <ProfileContent />
    </Suspense>
  );
}

function ProfileContent() {
  const { setMenuOpen } = useSidebar();
  const searchParams = useSearchParams();
  const fromSettings = searchParams.get("from") === "settings";

  const [isEditing, setIsEditing] = useState(false);
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [showPreview, setShowPreview] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    specialty: "",
    location: "",
    hospital: "",
    email: "",
    memberSince: "",
  });

  const [savedData, setSavedData] = useState(formData);

  // Load profile
  useEffect(() => {
    const loadProfile = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem("access_token");
        if (!token) return;

        const res = await fetch(`${API_URL}/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (res.ok) {
          const u = await res.json();
          const mapped = {
            name: u.full_name || "",
            specialty: u.specialization || "gastroenterologist",
            location: u.location || "Islamabad, Pakistan",
            hospital: u.institution || "",
            email: u.email || "",
            memberSince: u.created_at
              ? new Date(u.created_at).toLocaleDateString("en-US", {
                  month: "long",
                  year: "numeric",
                })
              : "—",
          };
          setFormData(mapped);
          setSavedData(mapped);

          // Profile image
          if (u.profile_image) {
            const imgUrl = u.profile_image.startsWith("http")
              ? u.profile_image
              : `${API_URL}${u.profile_image}`;
            setProfileImage(imgUrl);
          }

          localStorage.setItem("user", JSON.stringify(u));
        }
      } catch (e) {
        console.error(e);
        setErrorMsg("Could not load profile.");
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, []);

  const handleFieldChange = (field: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    const token = localStorage.getItem("access_token");
    if (!token) {
      setErrorMsg("Please log in again.");
      return;
    }

    try {
      setSaving(true);
      setErrorMsg(null);

      const res = await fetch(`${API_URL}/me`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          fullName: formData.name,
          institution: formData.hospital,
          specialization: formData.specialty,
        }),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.detail || "Could not save profile");
      }

      const u = await res.json();
      localStorage.setItem("user", JSON.stringify(u));

      const mapped = {
        ...formData,
        name: u.full_name || formData.name,
        specialty: u.specialization || formData.specialty,
        hospital: u.institution || formData.hospital,
        email: u.email || formData.email,
      };

      setFormData(mapped);
      setSavedData(mapped);
      setIsEditing(false);
    } catch (e: any) {
      setErrorMsg(e.message || "Could not save profile.");
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setFormData(savedData);
    setIsEditing(false);
    setErrorMsg(null);
  };

  // Upload profile picture (only in edit mode)
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const token = localStorage.getItem("access_token");
    if (!token) {
      setErrorMsg("Please log in again.");
      return;
    }

    try {
      setUploading(true);
      setErrorMsg(null);

      const formDataUpload = new FormData();
      formDataUpload.append("file", file);

      const res = await fetch(`${API_URL}/me/avatar`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formDataUpload,
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.detail || "Could not upload image");
      }

      const data = await res.json();
      const imgUrl = data.profile_image.startsWith("http")
        ? data.profile_image
        : `${API_URL}${data.profile_image}`;

      setProfileImage(imgUrl);

      // localStorage update
      const savedUser = localStorage.getItem("user");
      if (savedUser) {
        const u = JSON.parse(savedUser);
        u.profile_image = data.profile_image;
        localStorage.setItem("user", JSON.stringify(u));
      }
    } catch (e: any) {
      setErrorMsg(e.message || "Could not upload image.");
    } finally {
      setUploading(false);
    }
  };

  const getSpecialtyLabel = (value: string) => {
    switch (value) {
      case "gastroenterologist":
        return "Gastroenterologist";
      case "general-physician":
        return "General Physician";
      case "radiologist":
        return "Radiologist";
      case "surgeon":
        return "Surgeon";
      default:
        return "Other";
    }
  };

  const getInitials = (name: string) =>
    (name || "U")
      .split(" ")
      .map((n) => n[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center text-[13px] text-slate-400">
        Loading profile...
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto text-slate-800">
      {/* IMAGE PREVIEW POPUP (View mode) */}
      {showPreview && profileImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          onClick={() => setShowPreview(false)}
        >
          <div className="relative max-h-[85vh] max-w-[90vw]">
            <button
              onClick={() => setShowPreview(false)}
              className="absolute -right-3 -top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white text-slate-700 shadow-lg"
            >
              <X size={16} />
            </button>
            <img
              src={profileImage}
              alt="Profile"
              className="max-h-[85vh] max-w-[90vw] rounded-2xl object-contain shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        </div>
      )}

      <div className="flex min-h-full items-start justify-center">
        <div className="w-full px-4 py-4 sm:px-6 sm:py-5 lg:px-8">
          {/* HEADER */}
          <div className="mb-4 flex items-center gap-3">
            <button
              onClick={() => setMenuOpen(true)}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#17213b] shadow-sm lg:hidden"
            >
              <Menu size={19} />
            </button>

            <Link
              href={fromSettings ? "/dashboard/settings" : "/dashboard"}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#315FEA] shadow-sm transition hover:-translate-x-0.5 hover:bg-slate-50"
            >
              <ArrowLeft size={17} />
            </Link>

            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#1B63E8] to-[#22B8D6] text-white shadow-md shadow-blue-950/10">
              <UserRound size={17} />
            </div>

            <div className="min-w-0">
              <h2 className="font-heading text-[19px] font-bold leading-tight text-[#0B1B59]">
                Profile
              </h2>
              <p className="text-[11.5px] text-slate-500">
                View and manage your account details.
              </p>
            </div>
          </div>

          {errorMsg && (
            <div className="mb-4 rounded-xl border border-rose-100 bg-rose-50 px-4 py-3 text-[12px] text-rose-600">
              {errorMsg}
            </div>
          )}

          {/* PROFILE CARD */}
          <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_8px_30px_rgba(15,23,42,0.05)]">
            <div className="relative overflow-hidden px-6 pb-7 pt-7 sm:px-8">
              <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-[#EAF1FF] opacity-70 blur-2xl" />

              <div className="relative flex flex-col items-center text-center sm:flex-row sm:text-left">
                {/* AVATAR */}
                <div className="relative shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      if (!isEditing && profileImage) {
                        setShowPreview(true);
                      }
                    }}
                    className="flex h-[88px] w-[88px] items-center justify-center overflow-hidden rounded-full border-[5px] border-white bg-gradient-to-br from-[#EAF1FF] to-[#DCE9FF] text-[24px] font-bold text-[#315FEA] shadow-[0_5px_18px_rgba(49,95,234,0.12)]"
                  >
                    {profileImage ? (
                      <img
                        src={profileImage}
                        alt="Profile"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      getInitials(formData.name)
                    )}
                  </button>

                  {/* Camera only in Edit mode */}
                  {isEditing && (
                    <>
                      <input
                        id="profile-photo"
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        className="hidden"
                        onChange={handleImageUpload}
                      />
                      <label
                        htmlFor="profile-photo"
                        className="absolute bottom-0 right-0 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border-2 border-white bg-[#315FEA] text-white shadow-md transition hover:bg-[#1649C8]"
                      >
                        {uploading ? (
                          <span className="text-[10px]">...</span>
                        ) : (
                          <Camera size={12} />
                        )}
                      </label>
                    </>
                  )}
                </div>

                {/* Name + Specialty + Location */}
                <div className="mt-4 flex-1 sm:ml-6 sm:mt-0">
                  <h3 className="font-heading text-[19px] font-bold leading-tight tracking-[-0.2px] text-[#0B1B59]">
                    {formData.name || "User"}
                  </h3>
                  <p className="mt-0 text-[13px] font-medium leading-tight text-slate-500">
                    {getSpecialtyLabel(formData.specialty)}
                  </p>
                  <div className="mt-1 flex items-center justify-center gap-1.5 text-[12px] leading-tight text-slate-400 sm:justify-start">
                    <MapPin size={13} />
                    {formData.location || "—"}
                  </div>
                </div>

                {/* Edit / Save */}
                {isEditing ? (
                  <div className="mt-5 flex items-stretch overflow-hidden rounded-lg border border-slate-200 shadow-sm sm:mt-0">
                    <button
                      onClick={handleCancel}
                      disabled={saving}
                      className="px-4 py-2 text-[12.5px] font-semibold text-slate-600 transition hover:bg-slate-50"
                    >
                      Cancel
                    </button>
                    <div className="w-px bg-slate-200" />
                    <button
                      onClick={handleSave}
                      disabled={saving}
                      className="bg-gradient-to-r from-[#1B63E8] to-[#22B8D6] px-4 py-2 text-[12.5px] font-semibold text-white transition hover:shadow-lg disabled:opacity-60"
                    >
                      {saving ? "Saving..." : "Save Changes"}
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="mt-5 flex items-center justify-center gap-1.5 rounded-lg border border-blue-100 bg-[#EAF1FF] px-4 py-2 text-[12.5px] font-semibold text-[#315FEA] shadow-sm transition hover:bg-[#DCE9FF] sm:mt-0"
                  >
                    <Pencil size={13} />
                    Edit Profile
                  </button>
                )}
              </div>
            </div>

            <div className="mx-6 h-px bg-slate-100 sm:mx-8" />

            {/* ACCOUNT INFORMATION */}
            <div className="px-6 py-6 sm:px-8">
              <div className="mb-4">
                <h4 className="font-heading text-[13px] font-bold text-[#0B1B59]">
                  Account Information
                </h4>
                <p className="mt-0.5 text-[11.5px] text-slate-400">
                  Your registered account details
                </p>
              </div>

              <div className="divide-y divide-slate-100">
                <InfoRow
                  icon={UserRound}
                  label="Full Name"
                  value={formData.name}
                  isEditing={isEditing}
                  onChange={(v) => handleFieldChange("name", v)}
                />
                <InfoRow icon={Mail} label="Email Address" value={formData.email} />
                <InfoRow
                  icon={Stethoscope}
                  label="Specialization"
                  value={formData.specialty}
                  isEditing={isEditing}
                  onChange={(v) => handleFieldChange("specialty", v)}
                  type="select"
                />
                <InfoRow
                  icon={Building2}
                  label="Affiliation"
                  value={formData.hospital}
                  isEditing={isEditing}
                  onChange={(v) => handleFieldChange("hospital", v)}
                />
                <InfoRow icon={History} label="Member Since" value={formData.memberSince} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoRow({
  icon: Icon,
  label,
  value,
  isEditing,
  onChange,
  type = "text",
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  isEditing?: boolean;
  onChange?: (value: string) => void;
  type?: "text" | "select";
}) {
  const getSpecialtyLabel = (val: string) => {
    switch (val) {
      case "gastroenterologist":
        return "Gastroenterologist";
      case "general-physician":
        return "General Physician";
      case "radiologist":
        return "Radiologist";
      case "surgeon":
        return "Surgeon";
      default:
        return "Other";
    }
  };

  return (
    <div className="flex items-center gap-3 py-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F3F7FD] text-[#5A79A8]">
        <Icon size={16} />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-[10px] font-semibold uppercase tracking-[0.06em] text-slate-400">
          {label}
        </p>
        {isEditing && onChange ? (
          type === "select" ? (
            <div className="relative mt-1">
              <select
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="w-full appearance-none rounded-lg border border-slate-200 bg-slate-50/50 px-2.5 py-1.5 pr-8 text-[13px] font-medium text-slate-800 focus:border-[#315FEA]/40 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#315FEA]/10"
              >
                <option value="" disabled>
                  Select your specialization
                </option>
                <option value="gastroenterologist">Gastroenterologist</option>
                <option value="general-physician">General Physician</option>
                <option value="radiologist">Radiologist</option>
                <option value="surgeon">Surgeon</option>
                <option value="other">Other</option>
              </select>
              <ChevronDown
                size={15}
                className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400"
              />
            </div>
          ) : (
            <input
              type="text"
              value={value}
              onChange={(e) => onChange(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50/50 px-2.5 py-1.5 text-[13px] font-medium text-slate-800 focus:border-[#315FEA]/40 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#315FEA]/10"
            />
          )
        ) : (
          <p className="mt-0.5 truncate text-[13px] font-medium text-slate-800">
            {label === "Specialization" ? getSpecialtyLabel(value) : value || "—"}
          </p>
        )}
      </div>
    </div>
  );
}