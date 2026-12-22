"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useSidebar } from "@/components/SidebarContext";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  ArrowRight,
  ImageIcon,
  ListChecks,
  Loader2,
  Menu,
  ScanSearch,
  ShieldCheck,
  UploadCloud,
  X,
} from "lucide-react";

// ============================================================
// TYPES
// ============================================================

type TopPrediction = {
  label: string;
  confidence: number;
};

type PredictionResponse = {
  caseId: string;
  predictedClass: string;
  confidence: number;
  topPredictions: TopPrediction[];
  imageUrl?: string;
  gradCamUrl?: string;
  heatmapUrl?: string;
};

// ============================================================
// API CONFIGURATION
// ============================================================
// Add this to .env.local:
//
// NEXT_PUBLIC_API_URL=http://localhost:8000
//
// The frontend will then call:
// http://localhost:8000/predict
// ============================================================

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

const PREDICTION_ENDPOINT = `${API_URL}/predict/`;

// Must match the parameter name in the FastAPI endpoint:
// async def predict(image: UploadFile = File(...))
const UPLOAD_FIELD_NAME = "image";

// ============================================================
// STORAGE KEYS
// ============================================================

const SELECTED_IMAGE_KEY = "selectedImage";
const LATEST_PREDICTION_KEY = "latestPrediction";

const guidelines = [
  "Upload high-quality images",
  "Focus on the affected area",
  "Avoid blurry images",
  "Supported format: JPG, PNG, JPEG",
];

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/jpg"];

// ============================================================
// HELPER FUNCTIONS
// ============================================================

// Format the selected file size into KB or MB.
function formatFileSize(bytes: number): string {
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(0)} KB`;
  }

  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

// Convert the selected file into a data URL.
// The data URL is used to restore the image and display it
// on the Result page.
function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result);
      } else {
        reject(new Error("Could not read the selected image."));
      }
    };

    reader.onerror = () => {
      reject(new Error("Could not read the selected image."));
    };

    reader.readAsDataURL(file);
  });
}

// Validate the prediction response received from the backend
// before using the returned prediction data.
function validatePredictionResponse(data: unknown): PredictionResponse {
  if (!data || typeof data !== "object") {
    throw new Error("Invalid response received from the server.");
  }

  const result = data as Partial<PredictionResponse>;

  if (
    typeof result.predictedClass !== "string" ||
    typeof result.confidence !== "number"
  ) {
    throw new Error("The server returned an incomplete prediction result.");
  }

  if (!Array.isArray(result.topPredictions)) {
    throw new Error("The server did not return the prediction details.");
  }

  return {
    caseId:
      typeof result.caseId === "string" ? result.caseId : `EV-${Date.now()}`,

    predictedClass: result.predictedClass,

    confidence: result.confidence,

    topPredictions: result.topPredictions.map((item) => ({
      label: typeof item?.label === "string" ? item.label : "Unknown",
      confidence:
        typeof item?.confidence === "number" ? item.confidence : 0,
    })),

    imageUrl:
      typeof result.imageUrl === "string" ? result.imageUrl : undefined,

    gradCamUrl:
      typeof result.gradCamUrl === "string" ? result.gradCamUrl : undefined,

    heatmapUrl:
      typeof result.heatmapUrl === "string" ? result.heatmapUrl : undefined,
  };
}

// ============================================================
// NEW PREDICTION PAGE
// ============================================================

export default function NewPredictionPage() {
  const router = useRouter();
  const { setMenuOpen } = useSidebar();

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [selectedDataUrl, setSelectedDataUrl] = useState<string | null>(
    null
  );
  const [previewUrl, setPreviewUrl] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Track file selections so an older async operation cannot
  // overwrite a newer file selection.
  const selectionRef = useRef(0);

  // Revoke the previous temporary object URL when previewUrl
  // changes and when the component is unmounted.
  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  // ============================================================
  // RESTORE SELECTED IMAGE
  // ============================================================
  // Restore the previously selected image when the user returns
  // to this page, such as after visiting the Result page.
  // ============================================================

  useEffect(() => {
    let cancelled = false;

    const restoreImage = async () => {
      try {
        const saved = sessionStorage.getItem(SELECTED_IMAGE_KEY);

        if (!saved) return;

        const { dataUrl, name, type } = JSON.parse(saved);

        if (typeof dataUrl !== "string") return;

        const blob = await (await fetch(dataUrl)).blob();

        // Stop restoring if the page was left or the user
        // selected/removed another image.
        if (cancelled || selectionRef.current !== 0) return;

        const file = new File([blob], name || "image.jpg", {
          type: type || blob.type,
        });

        setSelectedFile(file);
        setSelectedDataUrl(dataUrl);
        setPreviewUrl(URL.createObjectURL(file));
      } catch {
        sessionStorage.removeItem(SELECTED_IMAGE_KEY);
      }
    };

    restoreImage();

    return () => {
      cancelled = true;
    };
  }, []);

  // ============================================================
  // FILE SELECTION
  // ============================================================

  const clearSelection = () => {
    selectionRef.current += 1;
    setSelectedFile(null);
    setSelectedDataUrl(null);
    setPreviewUrl("");
    sessionStorage.removeItem(SELECTED_IMAGE_KEY);
  };

  const handleFile = (file: File | undefined) => {
    if (!file) return;

    setErrorMsg(null);

    // Check whether the selected file is a supported image type.
    if (!ALLOWED_TYPES.includes(file.type)) {
      clearSelection();
      setErrorMsg("Please upload a JPG, PNG or JPEG image.");
      return;
    }

    selectionRef.current += 1;
    const currentSelection = selectionRef.current;

    setSelectedFile(file);
    setSelectedDataUrl(null);
    setPreviewUrl(URL.createObjectURL(file));

    // Convert the selected file to a data URL for storage
    // and later use on the Result page.
    fileToDataUrl(file)
      .then((dataUrl) => {
        // Ignore the result if another image was selected
        // while the conversion was in progress.
        if (selectionRef.current !== currentSelection) return;

        setSelectedDataUrl(dataUrl);

        try {
          sessionStorage.setItem(
            SELECTED_IMAGE_KEY,
            JSON.stringify({
              dataUrl,
              name: file.name,
              type: file.type,
            })
          );
        } catch {
          // If browser storage is full, keep the image working
          // on the current page but remove the stored version.
          sessionStorage.removeItem(SELECTED_IMAGE_KEY);
        }
      })
      .catch(() => {});
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleFile(e.target.files?.[0]);

    // Allow the user to select the same image again.
    e.target.value = "";
  };

  // ============================================================
  // DRAG & DROP
  // ============================================================

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);

    handleFile(e.dataTransfer.files?.[0]);
  };

  // ============================================================
  // ANALYZE IMAGE
  // ============================================================
  // Send the selected image to the FastAPI backend,
  // validate the prediction response, save the result,
  // and navigate to the Prediction Result page.
  // ============================================================

  const handleAnalyze = async () => {
    if (!selectedFile || isAnalyzing) return;

    setIsAnalyzing(true);
    setErrorMsg(null);

    try {
      // Prepare multipart/form-data for the FastAPI endpoint.
            const token = localStorage.getItem("access_token");
      if (!token) {
        setErrorMsg("Please log in again.");
        setIsAnalyzing(false);
        return;
      }

      const formData = new FormData();
      formData.append(UPLOAD_FIELD_NAME, selectedFile);

      const response = await fetch(PREDICTION_ENDPOINT, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      // Try to read the backend response even when
      // the request returns an error status.
      let responseData: unknown = null;

      try {
        responseData = await response.json();
      } catch {
        responseData = null;
      }

      // Handle backend errors and display the returned message
      // when one is available.
      if (!response.ok) {
        const backendMessage =
          responseData &&
          typeof responseData === "object" &&
          "detail" in responseData &&
          typeof (responseData as { detail?: unknown }).detail === "string"
            ? (responseData as { detail: string }).detail
            : null;

        throw new Error(
          backendMessage ||
            "The server could not analyze this image. Please try again."
        );
      }

      // Validate and normalize the successful prediction response.
      const prediction = validatePredictionResponse(responseData);

      // Reuse the existing data URL when available.
      // Otherwise convert the file again.
      let originalImage: string | undefined;

      try {
        originalImage =
          selectedDataUrl ?? (await fileToDataUrl(selectedFile));
      } catch {
        originalImage = undefined;
      }

      const completePrediction = {
        ...prediction,
        originalImage,
        fileName: selectedFile.name,
      };

      // Save the complete prediction for the Result and Heatmap pages.
      // If storage is too small, retry without the heavy original image.
      try {
        sessionStorage.setItem(
          LATEST_PREDICTION_KEY,
          JSON.stringify(completePrediction)
        );
      } catch {
        try {
          // Retry without the original image to reduce storage size.
          sessionStorage.setItem(
            LATEST_PREDICTION_KEY,
            JSON.stringify({ ...prediction, fileName: selectedFile.name })
          );
        } catch {
          throw new Error(
            "Prediction finished, but the result could not be saved in the browser."
          );
        }
      }

      // Navigate to the prediction result page after successful analysis.
      router.push("/dashboard/new-prediction/prediction-result");
    } catch (err) {
      // Display the error message and allow the user to try again.
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Something went wrong while analyzing the image."
      );

      setIsAnalyzing(false);
    }
  };

  // ============================================================
  // PAGE UI
  // ============================================================

  return (
    <div className="relative flex h-full flex-col overflow-y-auto lg:min-w-0 lg:overflow-hidden">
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
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#17213b] shadow-sm lg:hidden"
          >
            <Menu size={19} />
          </button>

          {/* Back to Dashboard */}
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

          {/* Page icon */}
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#1B63E8] to-[#22B8D6] text-white shadow-md shadow-blue-950/10">
            <ScanSearch size={17} />
          </div>

          {/* Page title and description */}
          <div>
            <h2 className="font-heading text-[19px] font-bold leading-tight text-[#0B1B59]">
              New Prediction
            </h2>

            <p className="text-[11.5px] text-slate-500">
              Upload an endoscopic image to get AI prediction with explanation.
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
            MAIN GRID
        ==================================================== */}

        <div className="mt-4 grid min-h-0 flex-1 grid-cols-1 gap-4 lg:grid-cols-[1.4fr_1fr]">
          {/* ==================================================
              LEFT — IMAGE UPLOAD
          ================================================== */}

          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`
              relative flex min-h-[260px] flex-1 lg:min-h-0 
              flex-col items-center justify-center 
              rounded-2xl border-2 border-dashed 
              bg-white px-6 text-center 
              shadow-[0_8px_30px_rgba(22,45,92,0.05)] 
              transition-all 
              ${
                isDragging
                  ? "border-[#315FEA] bg-blue-50"
                  : "border-slate-200 hover:border-[#315FEA]/40"
              }
            `}
          >
            {/* Hidden file input for image selection */}
            <input
              type="file"
              accept=".jpg,.jpeg,.png,image/jpeg,image/png"
              onChange={handleFileChange}
              className="absolute inset-0 cursor-pointer opacity-0"
            />

            {selectedFile ? (
              <>
                {/* Uploaded image success state */}
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-500 shadow-[0_8px_20px_rgba(16,185,129,0.15)]">
                  <CheckCircle2 size={28} strokeWidth={1.8} />
                </div>

                <h4 className="mt-4 text-[15px] font-semibold text-[#17213b]">
                  Image uploaded successfully
                </h4>

                <p className="mt-1 max-w-[320px] truncate text-[12px] font-medium text-slate-500">
                  {selectedFile.name}
                </p>

                <p className="mt-0.5 text-[11px] text-slate-400">
                  {formatFileSize(selectedFile.size)}
                </p>

                <p className="mt-4 text-[11.5px] text-slate-400">
                  Click Analyze Image to start the prediction.
                </p>

                {/* Remove selected image */}
                <button
                  type="button"
                  onClick={() => {
                    clearSelection();
                    setErrorMsg(null);
                  }}
                  disabled={isAnalyzing}
                  className="
                    relative z-10 mt-3 flex items-center gap-1.5 
                    rounded-lg border border-slate-200 bg-white 
                    px-4 py-2 text-[12px] font-semibold text-slate-500 
                    transition hover:border-red-200 hover:bg-red-50 
                    hover:text-red-500 disabled:opacity-50
                  "
                >
                  <X size={13} />
                  Remove image
                </button>

                <p className="mt-3 text-[10.5px] text-slate-400">
                  or drop another image here to replace it
                </p>
              </>
            ) : (
              <>
                {/* Default upload state */}
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#E9F0FF] to-[#D9F6FA] text-[#315FEA] shadow-[0_8px_20px_rgba(49,95,234,0.12)]">
                  <UploadCloud size={26} strokeWidth={1.7} />
                </div>

                <h4 className="mt-4 text-[15px] font-semibold text-[#17213b]">
                  Drag & drop your image here
                </h4>

                <p className="mt-1 text-[11.5px] text-slate-400">or</p>

                <span
                  className="
                    mt-3 rounded-lg 
                    bg-gradient-to-r from-[#1B63E8] to-[#22B8D6] 
                    px-5 py-2.5 
                    text-[13px] font-semibold text-white 
                    shadow-md shadow-blue-950/10 
                    transition hover:shadow-lg
                  "
                >
                  Browse Image
                </span>

                {/* Supported image formats */}
                <div className="mt-4 flex items-center gap-2">
                  {["JPG", "PNG", "JPEG"].map((format) => (
                    <span
                      key={format}
                      className="rounded-lg bg-slate-50 px-2.5 py-1 text-[10px] font-semibold text-slate-500"
                    >
                      {format}
                    </span>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* ==================================================
              RIGHT — PREVIEW AND GUIDELINES
          ================================================== */}

          <div className="flex min-h-0 flex-col gap-4">
            {/* Image preview */}
            <div className="flex min-h-0 flex-1 flex-col rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_8px_30px_rgba(22,45,92,0.05)]">
              <div className="mb-3 flex items-center gap-2">
                <ImageIcon size={14} className="text-[#315FEA]" />

                <p className="text-[12px] font-semibold text-[#17213b]">
                  Image Preview
                </p>
              </div>

              <div className="relative min-h-[220px] flex-1 overflow-hidden rounded-xl bg-slate-900 lg:min-h-0">
                {previewUrl ? (
                  <Image
                    src={previewUrl}
                    alt="Selected endoscopic image"
                    fill
                    className="object-cover"
                    unoptimized
                  />
                ) : (
                  <div className="flex h-full items-center justify-center px-4 text-center">
                    <p className="text-[11px] text-slate-400">
                      No image selected yet
                    </p>
                  </div>
                )}

                {/* Analysis loading overlay */}
                {isAnalyzing && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/55">
                    <Loader2
                      size={20}
                      className="animate-spin text-white"
                    />

                    <p className="text-[11px] font-semibold text-white">
                      Analyzing...
                    </p>

                    <p className="text-[10px] text-white/70">
                      AI is processing the image
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Image upload guidelines */}
            <div className="shrink-0 rounded-2xl border border-slate-100 bg-gradient-to-br from-blue-50 to-cyan-50/40 p-4">
              <div className="mb-2 flex items-center gap-2">
                <ListChecks size={14} className="text-[#315FEA]" />

                <p className="text-[12px] font-semibold text-[#17213b]">
                  Guidelines
                </p>
              </div>

              <ul className="space-y-1 text-[11.5px] leading-5 text-slate-500">
                {guidelines.map((g) => (
                  <li key={g} className="flex gap-2">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#315FEA]" />
                    {g}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* ====================================================
            FOOTER — ANALYZE BUTTON
        ==================================================== */}

        <div className="mt-4 grid shrink-0 grid-cols-1 items-center gap-4 lg:grid-cols-[1.4fr_1fr]">
          {/* Analyze image button */}
          <button
            onClick={handleAnalyze}
            disabled={!selectedFile || isAnalyzing}
            className="
              group flex w-full items-center justify-center 
              gap-2 rounded-xl 
              bg-gradient-to-r from-[#1B63E8] to-[#22B8D6] 
              px-6 py-3.5 
              text-[13px] font-semibold text-white 
              shadow-lg shadow-blue-950/10 
              transition-all 
              hover:-translate-y-0.5 hover:shadow-xl 
              disabled:cursor-not-allowed disabled:opacity-45 
              disabled:hover:translate-y-0
            "
          >
            {isAnalyzing ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                Analyze Image
                <ArrowRight
                  size={15}
                  className="transition-transform group-hover:translate-x-1"
                />
              </>
            )}
          </button>

          {/* Data security notice */}
          <div className="flex items-center justify-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5">
            <ShieldCheck size={13} className="shrink-0 text-slate-400" />

            <p className="text-center text-[10.5px] font-medium text-slate-500 lg:whitespace-nowrap">
              Your data is secure and used only for analysis.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}