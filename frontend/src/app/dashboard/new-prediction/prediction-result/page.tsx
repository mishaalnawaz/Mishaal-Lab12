"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useSidebar } from "@/components/SidebarContext";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Eye,
  Menu,
  Microscope,
} from "lucide-react";

// ============================================================
// TYPES
// ============================================================

type TopPrediction = {
  label: string;
  confidence: number;
};

type PredictionResult = {
  caseId: string;
  predictedClass: string;
  confidence: number;
  topPredictions: TopPrediction[];
  imageUrl: string;
};

// ============================================================
// STORAGE KEYS
// ============================================================
// These keys must match the keys used on the New Prediction page.
// ============================================================

const SELECTED_IMAGE_KEY = "selectedImage";
const LATEST_PREDICTION_KEY = "latestPrediction";

// ============================================================
// DEMO FALLBACK
// ============================================================
// Used only during development when no real prediction result
// is available. A production user will not see this fake result.
// ============================================================

const demoResult: PredictionResult = {
  caseId: "EV-1055",
  predictedClass: "Colon Polyps",
  confidence: 96.45,
  topPredictions: [
    { label: "Colon Polyps", confidence: 96.45 },
    { label: "Ulcerative Colitis", confidence: 2.61 },
    { label: "Normal Colon", confidence: 1.37 },
  ],
  imageUrl: "/demo-endoscopy.jpg",
};

const IS_DEV = process.env.NODE_ENV === "development";

// ============================================================
// HELPER FUNCTIONS
// ============================================================

// Safely convert a backend value into a valid number.
function toNumber(value: unknown, fallback = 0): number {
  const numberValue = Number(value);

  return Number.isFinite(numberValue) ? numberValue : fallback;
}

// Get the image selected on the New Prediction page.
// This is used as a fallback when the prediction result
// does not contain its own saved image.
function getSavedSelectedImage(): string | null {
  try {
    const saved = sessionStorage.getItem(SELECTED_IMAGE_KEY);

    if (!saved) return null;

    const { dataUrl } = JSON.parse(saved);

    return typeof dataUrl === "string" ? dataUrl : null;
  } catch {
    return null;
  }
}

// ============================================================
// PREDICTION RESULT PAGE
// ============================================================

export default function PredictionResultPage() {
  const router = useRouter();
  const { setMenuOpen } = useSidebar();

  const [result, setResult] = useState<PredictionResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [imageFailed, setImageFailed] = useState(false);

  // ============================================================
  // LOAD PREDICTION RESULT
  // ============================================================
  // Read the latest prediction saved by the New Prediction page
  // and normalize the backend response for the UI.
  // ============================================================

  useEffect(() => {
    try {
      const storedResult = sessionStorage.getItem(LATEST_PREDICTION_KEY);

      if (!storedResult) {
        setResult(IS_DEV ? demoResult : null);
        return;
      }

      const parsedResult = JSON.parse(storedResult);

      // Support both camelCase and snake_case backend responses.
      const caseId =
        parsedResult.caseId ||
        parsedResult.case_id ||
        `EV-${Date.now().toString().slice(-4)}`;

      const predictedClass =
        parsedResult.predictedClass ||
        parsedResult.predicted_class ||
        parsedResult.prediction ||
        parsedResult.class_name ||
        "Unknown";

      const confidence = toNumber(
        parsedResult.confidence ??
          parsedResult.prediction_confidence ??
          parsedResult.probability,
        0
      );

      const rawPredictions =
        parsedResult.topPredictions ||
        parsedResult.top_predictions ||
        parsedResult.predictions ||
        [];

      // Keep only the first three predictions for the result page.
      const topPredictions: TopPrediction[] = Array.isArray(rawPredictions)
        ? rawPredictions.slice(0, 3).map((prediction: any) => ({
            label:
              prediction.label ||
              prediction.class_name ||
              prediction.class ||
              prediction.name ||
              "Unknown",
            confidence: toNumber(
              prediction.confidence ??
                prediction.probability ??
                prediction.score,
              0
            ),
          }))
        : [];

      // If the backend only returns the main prediction,
      // add it as the first prediction.
      if (topPredictions.length === 0) {
        topPredictions.push({
          label: predictedClass,
          confidence,
        });
      }

      // Image priority:
      // 1. Original uploaded image saved with the prediction
      // 2. Image selected on the New Prediction page
      // 3. Image URL returned by the backend
      const imageUrl =
        parsedResult.originalImage ||
        getSavedSelectedImage() ||
        parsedResult.imageUrl ||
        parsedResult.image_url ||
        parsedResult.image ||
        parsedResult.uploaded_image ||
        "";

      setResult({
        caseId: String(caseId),
        predictedClass: String(predictedClass),
        confidence,
        topPredictions,
        imageUrl: String(imageUrl),
      });
    } catch (error) {
      console.error("Failed to load prediction result:", error);

      setErrorMsg("Could not load the prediction result.");
      setResult(IS_DEV ? demoResult : null);
    } finally {
      setLoading(false);
    }
  }, []);

  // ============================================================
  // OPEN HEATMAP
  // ============================================================
  // Navigate to the heatmap page using the current case ID.
  // ============================================================

  const handleViewHeatmap = () => {
    if (!result) return;

    const caseId = encodeURIComponent(result.caseId);

    router.push(`/dashboard/new-prediction/heatmap?case=${caseId}`);
  };

  // ============================================================
  // LOADING STATE
  // ============================================================

  if (loading) {
    return (
      <div className="flex h-full flex-1 items-center justify-center bg-[#F5F8FC]">
        <div className="text-center">
          <div className="mx-auto mb-3 h-8 w-8 animate-spin rounded-full border-2 border-[#315FEA] border-t-transparent" />

          <p className="text-sm font-medium text-slate-500">
            Loading prediction result...
          </p>
        </div>
      </div>
    );
  }

  // ============================================================
  // NO RESULT STATE
  // ============================================================
  // Show a fallback message when no prediction result is available.
  // ============================================================

  if (!result) {
    return (
      <div className="flex h-full flex-1 items-center justify-center bg-[#F5F8FC]">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <p className="text-sm font-semibold text-[#17213b]">
            {errorMsg || "No prediction result found."}
          </p>

          <button
            onClick={() => router.push("/dashboard/new-prediction")}
            className="mt-4 rounded-xl bg-gradient-to-r from-[#1B63E8] to-[#22B8D6] px-5 py-2.5 text-sm font-semibold text-white"
          >
            Back to Prediction
          </button>
        </div>
      </div>
    );
  }

  // ============================================================
  // MAIN PAGE UI
  // ============================================================

  return (
    <div className="relative flex h-full min-w-0 flex-col overflow-y-auto lg:overflow-hidden">
      {/* Background gradient and decorative accents */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[220px] overflow-hidden bg-gradient-to-b from-[#EAF1FF] via-[#F2F6FC] to-[#F5F8FC]">
        <div className="absolute -left-24 top-[-100px] h-[260px] w-[260px] rounded-full bg-[#1D66E8]/10 blur-3xl" />

        <div className="absolute right-[8%] top-[-110px] h-[280px] w-[280px] rounded-full bg-cyan-400/10 blur-3xl" />
      </div>

      <div className="relative z-10 flex min-h-full flex-col px-4 py-4 sm:px-6 sm:py-5 lg:h-full lg:px-8">
        {/* ====================================================
            HEADER
        ==================================================== */}

        <div className="mb-1 flex items-center gap-3">
          {/* Mobile sidebar menu button */}
          <button
            onClick={() => setMenuOpen(true)}
            className="
              flex h-9 w-9 shrink-0 items-center justify-center 
              rounded-xl bg-white text-[#17213b] shadow-sm lg:hidden 
            "
            aria-label="Open menu"
          >
            <Menu size={19} />
          </button>

          {/* Back to New Prediction */}
          <button
            onClick={() => router.push("/dashboard/new-prediction")}
            aria-label="Back to New Prediction"
            title="Back to New Prediction"
            className="
              flex h-9 w-9 shrink-0 items-center justify-center 
              rounded-xl border border-slate-200 bg-white 
              text-[#315FEA] shadow-sm transition 
              hover:-translate-x-0.5 hover:bg-slate-50 
            "
          >
            <ArrowLeft size={17} />
          </button>

          {/* Page icon */}
          <div
            className="
              flex h-9 w-9 shrink-0 items-center justify-center rounded-xl 
              bg-gradient-to-br from-[#1B63E8] to-[#22B8D6] 
              text-white shadow-md shadow-blue-950/10 
            "
          >
            <Microscope size={17} />
          </div>

          {/* Page title and case information */}
          <div>
            <h2 className="font-heading text-[19px] font-bold leading-tight text-[#0B1B59]">
              Prediction Result
            </h2>

            <p className="text-[11.5px] text-slate-500">
              Case {result.caseId} — analysis completed successfully.
            </p>
          </div>
        </div>

        {/* ====================================================
            ERROR MESSAGE
        ==================================================== */}

        {errorMsg && (
          <div className="mt-3 flex items-center gap-2.5 rounded-xl border border-red-100 bg-red-50 px-4 py-2.5 text-[12px] font-medium text-red-600">
            <AlertCircle size={16} className="shrink-0" />
            {errorMsg}
          </div>
        )}

        {/* ====================================================
            MAIN RESULT GRID
        ==================================================== */}

        <div className="mt-4 grid min-h-0 flex-1 grid-cols-1 gap-4 lg:grid-cols-[1fr_1.2fr]">
          {/* ==================================================
              LEFT — UPLOADED IMAGE
          ================================================== */}

          <div
            className="
              flex min-h-0 flex-col rounded-2xl 
              border border-slate-200 bg-white p-4 
              shadow-[0_8px_30px_rgba(22,45,92,0.05)] 
            "
          >
            <p className="mb-3 text-[12px] font-semibold text-[#17213b]">
              Uploaded Image
            </p>

            {/* Uploaded image preview */}
            <div className="relative min-h-[280px] flex-1 overflow-hidden rounded-xl bg-slate-900 lg:min-h-0">
              {result.imageUrl && !imageFailed ? (
                <Image
                  src={result.imageUrl}
                  alt="Analyzed endoscopic image"
                  fill
                  className="object-cover"
                  unoptimized
                  onError={() => setImageFailed(true)}
                />
              ) : (
                <div className="flex h-full items-center justify-center px-4 text-center">
                  <p className="text-[11px] text-slate-400">
                    Image preview is not available
                  </p>
                </div>
              )}
            </div>

            {/* ==================================================
                VIEW HEATMAP
            ================================================== */}

            <button
              onClick={handleViewHeatmap}
              className="
                group mt-3 flex shrink-0 items-center justify-center 
                gap-2 rounded-xl 
                bg-gradient-to-r from-[#1B63E8] to-[#22B8D6] 
                px-5 py-3 text-[13px] font-semibold text-white 
                shadow-lg shadow-blue-950/10 
                transition-all 
                hover:-translate-y-0.5 hover:shadow-xl 
              "
            >
              <Eye size={16} />

              View Heatmap

              <ArrowRight
                size={15}
                className="transition-transform group-hover:translate-x-1"
              />
            </button>
          </div>

          {/* ==================================================
              RIGHT — RESULT DETAILS
          ================================================== */}

          <div className="flex min-h-0 flex-col gap-4">
            {/* ==================================================
                MAIN FINDING
            ================================================== */}

            <div
              className="
                shrink-0 rounded-2xl border border-blue-100 
                bg-gradient-to-br from-blue-50 to-cyan-50/50 p-5 
              "
            >
              <p className="text-[9px] font-medium uppercase tracking-wide text-slate-400">
                Prediction Result
              </p>

              <p className="mt-1 text-[26px] font-bold text-[#0B1B59]">
                {result.predictedClass}
              </p>

              {/* Prediction confidence */}
              <span
                className="
                  mt-2 inline-flex items-center gap-1.5 
                  rounded-full bg-emerald-100 
                  px-3 py-1 text-[11px] font-semibold text-emerald-700 
                "
              >
                {result.confidence.toFixed(2)}% Confidence
              </span>
            </div>

            {/* ==================================================
                TOP 3 PREDICTIONS
            ================================================== */}

            <div
              className="
                min-h-0 flex-1 overflow-hidden rounded-2xl 
                border border-slate-100 bg-white p-4 
              "
            >
              <p className="mb-3 text-[12px] font-semibold text-[#17213b]">
                Top 3 Predictions
              </p>

              <div className="space-y-2.5">
                {result.topPredictions
                  .slice(0, 3)
                  .map((prediction, index) => (
                    <div
                      key={`${prediction.label}-${index}`}
                      className="
                        flex items-center gap-3 rounded-xl 
                        border border-slate-100 
                        bg-slate-50/70 px-4 py-3 
                      "
                    >
                      {/* Prediction ranking */}
                      <span
                        className="
                          flex h-6 w-6 shrink-0 items-center 
                          justify-center rounded-full bg-white 
                          text-[10px] font-bold text-slate-400 
                          shadow-sm 
                        "
                      >
                        {index + 1}
                      </span>

                      {/* Prediction class name */}
                      <span
                        className="
                          min-w-0 flex-1 truncate 
                          text-[12.5px] font-medium text-[#17213b] 
                        "
                      >
                        {prediction.label}
                      </span>

                      {/* Prediction confidence */}
                      <span
                        className={`
                          text-[12px] font-bold 
                          ${
                            index === 0
                              ? "text-emerald-600"
                              : "text-slate-500"
                          } 
                        `}
                      >
                        {prediction.confidence.toFixed(2)}%
                      </span>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}