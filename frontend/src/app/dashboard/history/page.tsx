"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useSidebar } from "@/components/SidebarContext";
import {
  ArrowLeft,
  History as HistoryIcon,
  Loader2,
  Menu,
  Search,
  AlertCircle,
  Trash2,
} from "lucide-react";

// ============================================================
// TYPES
// ============================================================

type HistoryItem = {
  caseId: string;
  predictedClass: string;
  confidence: number;
  date: string;
  thumbnailUrl: string;
  gradCamUrl?: string;
  topPredictions?: { label: string; confidence: number }[];
};

// ============================================================
// API
// ============================================================

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

// Badge colors for each finding.
const findingStyles: Record<string, string> = {
  "Colon polyps": "bg-red-50 text-red-600",
  "Colon Polyps": "bg-red-50 text-red-600",
  "Gastric polyps": "bg-orange-50 text-orange-600",
  "Accessory tools": "bg-slate-100 text-slate-600",
  "Normal mucosa and vascular pattern in the large bowel":
    "bg-emerald-50 text-emerald-600",
  "Barretts esophagus": "bg-amber-50 text-amber-600",
};

// ============================================================
// DATE + TIME
// ============================================================

function formatDateTime(value: string): string {
  if (!value) return "";

  const hasTime = /\d{1,2}:\d{2}/.test(value);

  if (!hasTime) return value;

  const parsed = new Date(value);

  if (Number.isNaN(parsed.getTime())) return value;

  const datePart = parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });

  const timePart = parsed.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });

  return `${datePart} · ${timePart}`;
}

// ============================================================
// HISTORY PAGE
// ============================================================

export default function HistoryPage() {
  const router = useRouter();
  const { setMenuOpen } = useSidebar();
  const [searchQuery, setSearchQuery] = useState("");
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [deleteTarget, setDeleteTarget] = useState<HistoryItem | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // ============================================================
  // FETCH HISTORY FROM BACKEND
  // ============================================================

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        setLoading(true);
        setErrorMsg(null);

        const token = localStorage.getItem("access_token");
        if (!token) {
          setErrorMsg("Please log in again.");
          setHistory([]);
          return;
        }

        const response = await fetch(`${API_URL}/history/`, {
          method: "GET",
          cache: "no-store",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (response.status === 401) {
          setErrorMsg("Session expired. Please log in again.");
          setHistory([]);
          return;
        }

        if (!response.ok) {
          throw new Error("Failed to load history");
        }

        const data = await response.json();
        setHistory(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error(error);
        setErrorMsg("Could not load prediction history.");
        setHistory([]);
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  // ============================================================
  // SEARCH FILTER
  // ============================================================

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return history;
    return history.filter(
      (item) =>
        item.caseId.toLowerCase().includes(q) ||
        item.predictedClass.toLowerCase().includes(q)
    );
  }, [searchQuery, history]);

  // ============================================================
  // CLICK ON HISTORY ITEM
  // ============================================================

  const handleItemClick = (item: HistoryItem) => {
    const predictionData = {
      caseId: item.caseId,
      predictedClass: item.predictedClass,
      confidence: item.confidence,
      topPredictions: item.topPredictions || [
        { label: item.predictedClass, confidence: item.confidence },
      ],
      gradCamUrl: item.gradCamUrl,
      originalImage: item.thumbnailUrl,
    };

    sessionStorage.setItem("latestPrediction", JSON.stringify(predictionData));
    router.push("/dashboard/new-prediction/prediction-result");
  };

  // ============================================================
  // DELETE ONE HISTORY ITEM (with JWT)
  // ============================================================

  const handleDelete = async () => {
    if (!deleteTarget || isDeleting) return;

    setIsDeleting(true);
    setErrorMsg(null);

    try {
      const token = localStorage.getItem("access_token");
      if (!token) {
        setErrorMsg("Please log in again.");
        return;
      }

      const response = await fetch(
        `${API_URL}/history/${encodeURIComponent(deleteTarget.caseId)}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.status === 401) {
        setErrorMsg("Session expired. Please log in again.");
        return;
      }

      if (!response.ok) {
        throw new Error("Failed to delete");
      }

      setHistory((prev) =>
        prev.filter((item) => item.caseId !== deleteTarget.caseId)
      );
    } catch (error) {
      console.error(error);
      setErrorMsg("Could not delete this case. Please try again.");
    } finally {
      setIsDeleting(false);
      setDeleteTarget(null);
    }
  };

  return (
    <div className="relative flex h-full flex-col overflow-hidden lg:min-w-0">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[220px] overflow-hidden bg-gradient-to-b from-[#EAF1FF] via-[#F2F6FC] to-[#F5F8FC]">
        <div className="absolute -left-24 top-[-100px] h-[260px] w-[260px] rounded-full bg-[#1D66E8]/10 blur-3xl" />
        <div className="absolute right-[8%] top-[-110px] h-[280px] w-[280px] rounded-full bg-cyan-400/10 blur-3xl" />
      </div>

      <div className="relative z-10 flex h-full flex-col px-4 py-4 sm:px-6 sm:py-5 lg:px-8">
        <div className="mb-1 flex items-center gap-3">
          <button
            onClick={() => setMenuOpen(true)}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#17213b] shadow-sm lg:hidden"
          >
            <Menu size={19} />
          </button>

          <button
            onClick={() => router.push("/dashboard")}
            aria-label="Back to Dashboard"
            title="Back to Dashboard"
            className="
              flex h-9 w-9 shrink-0 items-center justify-center
              rounded-xl border border-slate-200 bg-white
              text-[#315FEA] shadow-sm transition
              hover:-translate-x-0.5 hover:bg-slate-50
            "
          >
            <ArrowLeft size={17} />
          </button>

          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#1B63E8] to-[#22B8D6] text-white shadow-md shadow-blue-950/10">
            <HistoryIcon size={17} />
          </div>

          <div className="min-w-0">
            <h2 className="font-heading text-[19px] font-bold leading-tight text-[#0B1B59]">
              Prediction History
            </h2>
            <p className="text-[11.5px] text-slate-500">
              Browse and review all past AI-assisted predictions.
            </p>
          </div>
        </div>

        {errorMsg && (
          <div className="mt-3 flex items-center gap-2.5 rounded-xl border border-red-100 bg-red-50 px-4 py-2.5 text-[12px] font-medium text-red-600">
            <AlertCircle size={16} className="shrink-0" />
            {errorMsg}
          </div>
        )}

        <div className="relative mt-4 w-full shrink-0">
          <Search
            size={15}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by Case ID or finding..."
            className="
              w-full rounded-xl
              border border-slate-200
              bg-white py-2.5 pl-9 pr-4
              text-[12.5px] text-[#17213b]
              placeholder:text-slate-400
              outline-none transition
              focus:border-[#315FEA]/40
              focus:ring-2 focus:ring-[#315FEA]/10
            "
          />
        </div>

        <div className="mt-4 min-h-0 flex-1 overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-[0_8px_30px_rgba(22,45,92,0.05)]">
          {loading ? (
            <div className="flex h-full items-center justify-center p-8">
              <Loader2 size={24} className="animate-spin text-[#315FEA]" />
            </div>
          ) : filtered.length === 0 ? (
            <div className="flex h-full items-center justify-center p-8">
              <p className="text-[12.5px] text-slate-400">
                {history.length === 0
                  ? "No predictions yet. Make a new prediction first."
                  : "No cases match your search."}
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {filtered.map((item) => (
                <div
                  key={item.caseId}
                  className="group flex items-center transition hover:bg-slate-50"
                >
                  <button
                    onClick={() => handleItemClick(item)}
                    className="flex min-w-0 flex-1 items-center gap-3 px-3 py-3 text-left sm:gap-4 sm:px-4"
                  >
                    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-slate-900">
                      <Image
                        src={
                          item.gradCamUrl ||
                          item.thumbnailUrl ||
                          "/demo-endoscopy.jpg"
                        }
                        alt={item.predictedClass}
                        fill
                        className="object-cover"
                        unoptimized
                      />
                    </div>

                    <div className="flex min-w-0 flex-1 flex-col gap-1.5 md:flex-row md:items-center md:gap-4">
                      <div className="flex min-w-0 items-center gap-2 md:contents">
                        <span className="shrink-0 text-[12px] font-semibold text-[#17213b] md:w-24">
                          {item.caseId}
                        </span>

                        <span
                          className={`min-w-0 max-w-[180px] truncate rounded-full px-2.5 py-1 text-center text-[11px] font-semibold md:shrink-0 ${
                            findingStyles[item.predictedClass] ??
                            "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {item.predictedClass}
                        </span>
                      </div>

                      <div className="flex min-w-0 items-center gap-3 md:contents">
                        <div className="flex min-w-0 flex-1 items-center gap-2">
                          <div className="h-1.5 w-full max-w-[140px] overflow-hidden rounded-full bg-slate-100">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-[#1B63E8] to-[#22B8D6]"
                              style={{
                                width: `${Math.min(item.confidence, 100)}%`,
                              }}
                            />
                          </div>
                          <span className="shrink-0 text-[11.5px] font-semibold text-slate-500">
                            {item.confidence.toFixed(2)}%
                          </span>
                        </div>

                        <span className="shrink-0 whitespace-nowrap text-[11px] text-slate-400 md:text-[11.5px]">
                          {formatDateTime(item.date)}
                        </span>
                      </div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setDeleteTarget(item)}
                    aria-label={`Delete case ${item.caseId}`}
                    title="Delete this case"
                    className="
                      mr-2 flex h-8 w-8 shrink-0 items-center justify-center sm:mr-3
                      rounded-lg text-slate-400 transition
                      hover:bg-red-50 hover:text-red-500
                      focus:opacity-100
                      lg:opacity-0 lg:group-hover:opacity-100
                    "
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {deleteTarget && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/40 px-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-500">
              <Trash2 size={20} />
            </div>

            <h3 className="mt-4 text-[16px] font-bold text-[#0B1B59]">
              Delete this case?
            </h3>

            <p className="mt-1.5 text-[12.5px] leading-5 text-slate-500">
              Case{" "}
              <span className="font-semibold text-[#17213b]">
                {deleteTarget.caseId}
              </span>{" "}
              will be permanently removed from your history. This action cannot
              be undone.
            </p>

            <div className="mt-5 flex gap-3">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                disabled={isDeleting}
                className="flex-1 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-[13px] font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleDelete}
                disabled={isDeleting}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-500 px-4 py-2.5 text-[13px] font-semibold text-white transition hover:bg-red-600 disabled:opacity-60"
              >
                {isDeleting ? (
                  <>
                    <Loader2 size={14} className="animate-spin" />
                    Deleting...
                  </>
                ) : (
                  "Delete"
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}