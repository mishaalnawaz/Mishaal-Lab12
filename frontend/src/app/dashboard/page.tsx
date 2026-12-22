"use client";

import Link from "next/link";
import {
  ArrowDownRight,
  ArrowUpRight,
  Bell,
  CalendarDays,
  ChevronRight,
  Clock,
  Menu,
  Plus,
  ScanSearch,
  Search,
  ShieldCheck,
  Stethoscope,
  Activity,
  Eye,
  Microscope,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useSidebar } from "@/components/SidebarContext";

// ==================== SEVERITY STYLES ====================

const severityStyles: Record<string, string> = {
  high: "bg-rose-50 text-rose-600 ring-1 ring-inset ring-rose-100",
  moderate: "bg-amber-50 text-amber-600 ring-1 ring-inset ring-amber-100",
  clear: "bg-emerald-50 text-emerald-600 ring-1 ring-inset ring-emerald-100",
};

// ==================== DASHBOARD PAGE ====================

export default function DashboardPage() {
  const [predictions, setPredictions] = useState<any[]>([]);
  const [chartData, setChartData] = useState<any[]>([]);
  const [diseases, setDiseases] = useState<any[]>([]);
  const [totalPredictions, setTotalPredictions] = useState(0);
  const [avgConfidence, setAvgConfidence] = useState(0);

  const { setMenuOpen } = useSidebar();
  const [currentDate, setCurrentDate] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [user, setUser] = useState<any>(null);

  // ==================== CURRENT DATE ====================

  useEffect(() => {
    const updateDate = () => {
      const today = new Date();
      const formattedDate = today.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
      setCurrentDate(formattedDate);
    };

    updateDate();
    const interval = setInterval(updateDate, 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  // ==================== LOGGED-IN USER + DASHBOARD STATS ====================

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch {
        localStorage.removeItem("user");
      }
    }

    const loadStats = async () => {
      try {
        const token = localStorage.getItem("access_token");
        if (!token) return;

        const res = await fetch("http://localhost:8000/dashboard/stats", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!res.ok) return;

        const data = await res.json();

        setPredictions(data.recentPredictions || []);
        setChartData(data.chartData || []);
        setDiseases(data.diseases || []);
        setTotalPredictions(data.totalPredictions || 0);
        setAvgConfidence(data.avgConfidence || 0);

        if (data.userName) {
          setUser((prev: any) => ({
            ...(prev || {}),
            full_name: data.userName,
          }));
        }
      } catch (e) {
        console.error(e);
      }
    };

    loadStats();
  }, []);

  // ==================== SEARCH BY CASE ID ====================

  const filteredPredictions = predictions.filter((item) =>
    (item.id || "").toLowerCase().includes(searchQuery.toLowerCase().trim())
  );

  return (
    <div className="relative min-h-0 flex-1 overflow-y-auto lg:min-w-0">
      <div
        className="
          pointer-events-none absolute inset-x-0 top-0 h-[280px] overflow-hidden
          bg-gradient-to-b from-[#EAF1FF] via-[#F2F6FC] to-[#F5F8FC]
        "
      >
        <div className="absolute -left-32 top-[-120px] h-[320px] w-[320px] rounded-full bg-[#1D66E8]/10 blur-3xl" />
        <div className="absolute right-[8%] top-[-140px] h-[360px] w-[360px] rounded-full bg-cyan-400/10 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1450px] px-3 py-4 sm:px-5 lg:px-8">
        {/* ==================== TOP HEADER ==================== */}

        <header
          className="
            relative flex h-[68px] items-center gap-3
            rounded-[22px] border border-white/60
            bg-white/70 px-4 shadow-[0_8px_28px_rgba(22,45,92,0.06)]
            backdrop-blur-md sm:px-5
          "
        >
          <button
            onClick={() => setMenuOpen(true)}
            className="
              flex h-9 w-9 shrink-0 items-center justify-center
              rounded-xl bg-slate-50 text-[#17213b] lg:hidden
            "
          >
            <Menu size={20} />
          </button>

          <div className="relative w-full flex-1">
            <Search
              size={16}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by Case ID..."
              className="
                w-full rounded-xl border border-slate-200 bg-slate-50
                py-2.5 pl-10 pr-4 text-[13px] text-[#17213b]
                placeholder:text-slate-400
                outline-none transition
                focus:border-[#315FEA]/40 focus:bg-white
                focus:ring-2 focus:ring-[#315FEA]/10
              "
            />
          </div>

          <div className="ml-auto flex items-center gap-2 sm:gap-3">
            <button
              className="
                relative hidden h-9 w-9 items-center justify-center
                rounded-xl bg-slate-50 text-[#315FEA]
                transition hover:bg-slate-100 sm:flex
              "
            >
              <Bell size={17} />
              <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-cyan-500 ring-2 ring-white" />
            </button>

            <div className="hidden h-8 w-px bg-slate-200 sm:block" />
            <div className="hidden items-center gap-2.5 sm:flex">
            
            <Link
              href="/dashboard/profile"
              className="hidden items-center gap-2.5 rounded-xl px-1.5 py-1 transition hover:bg-slate-50 sm:flex">
              <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-[#2563EB] to-[#22B8D6]">
                {user?.profile_image ? (
                  <img
                    src={
                      user.profile_image.startsWith("http")
                        ? user.profile_image
                        : `http://localhost:8000${user.profile_image}`
                    }
                    alt="Profile"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <Stethoscope size={17} className="text-white" />
                )}
              </div>
              <div>
                <p className="text-[12px] font-semibold text-[#17213b]">
                  {user?.full_name || "Doctor"}
                </p>
                <p className="text-[10px] text-slate-400">
                  {user?.specialization || "Doctor"}
                </p>
              </div>
            </Link>
          </div> 
          </div>
        </header>

        {/* ==================== WELCOME SECTION ==================== */}

        <section className="px-2 pb-[105px] pt-8 sm:px-4 sm:pt-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="mb-1 text-sm text-slate-500">Welcome,</p>
              <h2 className="font-heading text-3xl font-bold tracking-tight text-[#0B1B59] sm:text-[34px]">
                {user?.full_name || "Doctor"}
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Here is what is happening with your predictions.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-[#17213b] shadow-sm">
                <CalendarDays size={16} className="text-[#315FEA]" />
                {currentDate || "Loading date..."}
              </div>

              <Link
                href="/dashboard/new-prediction"
                className="
                  group flex items-center gap-2 rounded-xl
                  bg-gradient-to-r from-[#1B63E8] to-[#22B8D6]
                  px-4 py-3 text-sm font-semibold text-white
                  shadow-lg shadow-blue-950/10 transition
                  hover:-translate-y-0.5 hover:shadow-xl
                  hover:shadow-blue-950/20
                "
              >
                <Plus
                  size={17}
                  className="transition-transform duration-300 group-hover:rotate-90"
                />
                New Prediction
              </Link>
            </div>
          </div>
        </section>

        {/* ==================== STATISTICS CARDS ==================== */}

        <section className="-mt-[70px]">
          <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
              icon={<ScanSearch size={18} />}
              title="Total Analyses"
              value={String(totalPredictions)}
              trend={null}
              subtitle="your predictions"
            />

            <StatCard
              icon={<Activity size={18} />}
              title="Recent Cases"
              value={String(predictions.length)}
              trend={null}
              subtitle="shown below"
            />

            <StatCard
              icon={<ShieldCheck size={18} />}
              title="Average Confidence"
              value={`${avgConfidence}%`}
              trend={null}
              subtitle="across all predictions"
            />

            <StatCard
              icon={<Microscope size={18} />}
              title="Top Detected Disease"
              value={diseases[0]?.name || "—"}
              valueSize="text-[16px]"
              trend={null}
              subtitle={
                diseases[0]
                  ? `${diseases[0].value}% of your predictions`
                  : "no data yet"
              }
            />
          </div>

          <div className="grid grid-cols-1 items-stretch gap-5 xl:grid-cols-12">
            {/* ==================== RECENT PREDICTIONS ==================== */}

            <DashboardCard className="flex h-full flex-col xl:col-span-7">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <h3 className="font-heading text-[16px] font-bold text-[#0B1B59]">
                    Recent Predictions
                  </h3>
                  <p className="mt-1 text-[11px] text-slate-400">
                    Latest AI-assisted endoscopic readings
                  </p>
                </div>

                <Link
                  href="/dashboard/history"
                  className="flex items-center gap-1 text-xs font-semibold text-[#315FEA] transition hover:text-[#1649C8]"
                >
                  View All
                  <ChevronRight size={14} />
                </Link>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[620px]">
                  <thead>
                    <tr className="border-b border-slate-100">
                      <th className="pb-3 text-left text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                        Case ID
                      </th>
                      <th className="pb-3 text-left text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                        Finding
                      </th>
                      <th className="pb-3 text-left text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                        Confidence
                      </th>
                      <th className="pb-3 text-left text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                        Date
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredPredictions.length > 0 ? (
                      filteredPredictions.map((item) => (
                        <tr
                          key={item.id}
                          className="border-b border-slate-50 last:border-0 hover:bg-slate-50/60"
                        >
                          <td className="py-3 text-[11px] font-semibold text-slate-400">
                            {item.id}
                          </td>
                          <td className="py-3">
                            <span
                              className={`inline-flex rounded-full px-2.5 py-1 text-[10.5px] font-semibold ${
                                severityStyles[item.severity] ||
                                severityStyles.clear
                              }`}
                            >
                              {item.disease}
                            </span>
                          </td>
                          <td className="py-3">
                            <div className="flex items-center gap-2">
                              <div className="h-1.5 w-14 overflow-hidden rounded-full bg-slate-100">
                                <div
                                  className="h-full rounded-full bg-gradient-to-r from-[#315FEA] to-[#35B9CE]"
                                  style={{
                                    width: `${item.confidence || 0}%`,
                                  }}
                                />
                              </div>
                              <span className="text-[11px] font-semibold text-slate-600">
                                {Number(item.confidence || 0).toFixed(2)}%
                              </span>
                            </div>
                          </td>
                          <td className="py-3">
                            <div className="flex items-center gap-1.5 text-[10.5px] text-slate-400">
                              <Clock size={11} className="text-slate-300" />
                              {item.date}
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td
                          colSpan={4}
                          className="py-10 text-center text-[12px] text-slate-400"
                        >
                          {searchQuery
                            ? `No case found for "${searchQuery}"`
                            : "No predictions yet. Start a new prediction."}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </DashboardCard>

            {/* ==================== TOP DISEASES ==================== */}

            <DashboardCard className="flex h-full flex-col xl:col-span-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-heading text-[16px] font-bold text-[#0B1B59]">
                    Top Diseases
                  </h3>
                  <p className="mt-1 text-[11px] text-slate-400">
                    Distribution across your predictions
                  </p>
                </div>
                <span className="shrink-0 rounded-lg bg-blue-50 px-3 py-1.5 text-[10px] font-semibold text-[#315FEA]">
                  Your data
                </span>
              </div>

              <div className="mt-4 flex flex-1 items-center justify-center gap-5 sm:gap-7 lg:gap-8">
                <div className="shrink-0">
                  <DonutChart diseases={diseases} total={totalPredictions} />
                </div>

                <div className="min-w-0 max-w-[300px] flex-1">
                  <div className="space-y-3.5">
                    {diseases.length > 0 ? (
                      diseases.map((disease) => (
                        <div
                          key={disease.name}
                          className="flex items-center justify-between gap-4"
                        >
                          <div className="flex min-w-0 items-center gap-2.5">
                            <span
                              className="h-2.5 w-2.5 shrink-0 rounded-full"
                              style={{ backgroundColor: disease.color }}
                            />
                            <span className="truncate text-[11px] font-medium text-slate-600">
                              {disease.name}
                            </span>
                          </div>
                          <span className="shrink-0 text-[11px] font-bold text-[#17213b]">
                            {disease.value}%
                          </span>
                        </div>
                      ))
                    ) : (
                      <p className="text-[11px] text-slate-400">
                        No disease data yet.
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-3 border-t border-slate-100 pt-3 text-[10px] font-medium text-slate-400">
                <span>{diseases.length} Disease Classes</span>
                <span className="h-1 w-1 rounded-full bg-slate-300" />
                <span>{totalPredictions} Total Analyses</span>
              </div>
            </DashboardCard>

            {/* ==================== PREDICTIONS CHART ==================== */}

            <DashboardCard className="flex h-full min-h-[330px] flex-col xl:col-span-7">
              <div className="mb-1 flex items-start justify-between">
                <div>
                  <h3 className="font-heading text-[16px] font-bold text-[#0B1B59]">
                    Predictions Over Time
                  </h3>
                  <p className="mt-1 text-[11px] text-slate-400">
                    Your submitted analyses by day
                  </p>
                </div>
              </div>

              <div className="mt-1 flex min-h-0 flex-1 items-stretch">
                <MonthlyChart chartData={chartData} />
              </div>
            </DashboardCard>

            {/* ==================== LATEST ANALYSIS ==================== */}

            <DashboardCard className="flex h-full flex-col xl:col-span-5">
              <div className="flex h-full flex-col">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-heading text-[16px] font-bold text-[#0B1B59]">
                      Latest Analysis
                    </h3>
                    <p className="mt-1 text-[11px] text-slate-400">
                      Most recent AI prediction result
                    </p>
                  </div>

                  <span className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold text-emerald-600">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    {predictions[0] ? "Completed" : "Waiting"}
                  </span>
                </div>

                <div className="mt-6 rounded-xl border border-blue-100 bg-gradient-to-br from-blue-50 to-cyan-50/50 p-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#315FEA] shadow-sm">
                      <Activity size={20} />
                    </div>
                    <div>
                      <p className="text-[10px] font-medium text-slate-400">
                        DETECTED FINDING
                      </p>
                      <h4 className="mt-1 text-[18px] font-bold text-[#0B1B59]">
                        {predictions[0]?.disease || "No prediction yet"}
                      </h4>
                    </div>
                  </div>

                  <div className="mt-5">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-[10px] font-medium text-slate-500">
                        AI Confidence
                      </span>
                      <span className="text-[12px] font-bold text-[#315FEA]">
                        {predictions[0]
                          ? `${Number(predictions[0].confidence).toFixed(2)}%`
                          : "—"}
                      </span>
                    </div>

                    <div className="h-2 w-full overflow-hidden rounded-full bg-blue-100">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#315FEA] to-[#22B8D6]"
                        style={{
                          width: predictions[0]
                            ? `${predictions[0].confidence}%`
                            : "0%",
                        }}
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#315FEA] shadow-sm">
                    <Eye size={17} />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold text-[#17213b]">
                      Grad-CAM Heatmap
                    </p>
                    <p className="mt-0.5 text-[10px] text-slate-400">
                      Visual explanation available in history
                    </p>
                  </div>
                  <ShieldCheck
                    size={16}
                    className="ml-auto shrink-0 text-emerald-500"
                  />
                </div>

                <Link
                  href="/dashboard/history"
                  className="group mt-auto flex w-full items-center justify-center gap-2 pt-5 text-[11px] font-semibold text-[#315FEA] transition hover:text-[#1649C8]"
                >
                  View Full Analysis
                  <ChevronRight
                    size={15}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </DashboardCard>
          </div>
        </section>
      </div>
    </div>
  );
}

// ==================== STAT CARD ====================

function StatCard({
  icon,
  title,
  value,
  valueSize = "text-[24px]",
  trend,
  trendValue,
  subtitle,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
  valueSize?: string;
  trend: "up" | "down" | null;
  trendValue?: string;
  subtitle: string;
}) {
  return (
    <div className="min-w-0 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_8px_30px_rgba(22,45,92,0.07)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_35px_rgba(22,45,92,0.11)]">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-[10px] font-medium text-slate-400">
            {title}
          </p>
          <h3
            className={`mt-2 truncate font-heading ${valueSize} font-bold tracking-tight text-[#0B1B59]`}
          >
            {value}
          </h3>
          <div className="mt-2 flex items-center gap-1.5 text-[10px]">
            {trend && (
              <span
                className={`flex items-center gap-0.5 font-semibold ${
                  trend === "up" ? "text-emerald-600" : "text-rose-500"
                }`}
              >
                {trend === "up" ? (
                  <ArrowUpRight size={11} />
                ) : (
                  <ArrowDownRight size={11} />
                )}
                {trendValue}
              </span>
            )}
            <span className="text-slate-400">{subtitle}</span>
          </div>
        </div>
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#E9F0FF] to-[#D9F6FA] text-[#315FEA]">
          {icon}
        </div>
      </div>
    </div>
  );
}

// ==================== DASHBOARD CARD ====================

function DashboardCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`
        min-w-0 rounded-2xl border
        border-slate-200/80 bg-white p-5
        shadow-[0_8px_30px_rgba(22,45,92,0.06)]
        transition
        hover:shadow-[0_12px_35px_rgba(22,45,92,0.09)]
        ${className}
      `}
    >
      {children}
    </div>
  );
}

// ==================== MONTHLY CHART ====================

function MonthlyChart({
  chartData,
}: {
  chartData: { day: string; value: number }[];
}) {
  if (!chartData || chartData.length === 0) {
    return (
      <div className="flex h-full min-h-[245px] w-full items-center justify-center text-[12px] text-slate-400">
        No chart data yet. Run a prediction first.
      </div>
    );
  }

  const chartTop = 18;
  const chartBottom = 166;
  const chartHeight = chartBottom - chartTop;
  const maxVal = Math.max(...chartData.map((d) => d.value), 1);

  const points = chartData.map((item, index) => {
    const x =
      chartData.length === 1
        ? 230
        : 42 + (index * (420 - 42)) / (chartData.length - 1);
    const y = chartBottom - (item.value / maxVal) * chartHeight;
    return { x, y };
  });

  const linePath = points
    .map((p, i) => {
      if (i === 0) return `M ${p.x},${p.y}`;
      const prev = points[i - 1];
      const midX = (prev.x + p.x) / 2;
      return `C ${midX},${prev.y} ${midX},${p.y} ${p.x},${p.y}`;
    })
    .join(" ");

  const areaPath = `${linePath} L ${points[points.length - 1].x},${chartBottom} L ${points[0].x},${chartBottom} Z`;

  return (
    <div className="flex h-full min-h-[245px] w-full items-stretch">
      <svg
        viewBox="0 0 430 195"
        className="h-full w-full"
        preserveAspectRatio="none"
      >
        {[18, 55, 92, 129, 166].map((y) => (
          <line
            key={y}
            x1="38"
            x2="420"
            y1={y}
            y2={y}
            stroke="#eef1f7"
            strokeWidth="1"
          />
        ))}

        <path d={areaPath} fill="url(#chartGradient)" />
        <path
          d={linePath}
          fill="none"
          stroke="#315FEA"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {points.map((p, index) => (
          <circle
            key={`${chartData[index].day}-${index}`}
            cx={p.x}
            cy={p.y}
            r={index === points.length - 1 ? 4.5 : 3}
            fill="#ffffff"
            stroke="#315FEA"
            strokeWidth="2.5"
          />
        ))}

        {chartData.map((item, index) => (
          <text
            key={`label-${index}`}
            x={points[index].x - 10}
            y="190"
            fontSize="9"
            fill="#a3adba"
          >
            {item.day}
          </text>
        ))}

        <defs>
          <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#315FEA" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#315FEA" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

// ==================== DONUT CHART ====================

function DonutChart({
  diseases,
  total,
}: {
  diseases: { name: string; value: number; color: string }[];
  total: number;
}) {
  const radius = 58;
  const circumference = 2 * Math.PI * radius;
  let accumulated = 0;

  if (!diseases || diseases.length === 0) {
    return (
      <div className="relative flex h-[175px] w-[175px] shrink-0 items-center justify-center rounded-full border border-slate-100 text-[11px] text-slate-400">
        No data
      </div>
    );
  }

  return (
    <div className="relative h-[175px] w-[175px] shrink-0">
      <svg viewBox="0 0 150 150" className="h-full w-full -rotate-90">
        <circle
          cx="75"
          cy="75"
          r={radius}
          fill="none"
          stroke="#eef1f5"
          strokeWidth="16"
        />

        {diseases.map((disease) => {
          const dash = (disease.value / 100) * circumference;
          const offset = -(accumulated / 100) * circumference;
          accumulated += disease.value;

          return (
            <circle
              key={disease.name}
              cx="75"
              cy="75"
              r={radius}
              fill="none"
              stroke={disease.color}
              strokeWidth="16"
              strokeDasharray={`${dash} ${circumference - dash}`}
              strokeDashoffset={offset}
              strokeLinecap="round"
            />
          );
        })}
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-[24px] font-bold text-[#0B1B59]">{total}</span>
        <span className="text-[9px] uppercase tracking-wide text-slate-400">
          Total Cases
        </span>
      </div>
    </div>
  );
}