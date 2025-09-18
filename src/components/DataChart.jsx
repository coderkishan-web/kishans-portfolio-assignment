// EquityAndDrawdown.jsx
import React, { useState, useMemo } from "react";
import {
  ResponsiveContainer,
  ComposedChart,
  Line,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

/** Parse flexible date strings:
 * - Accepts "dd-mm-yyyy" or "dd/mm/yyyy" or ISO "yyyy-mm-dd".
 * - Returns a Date (time set to midnight).
 */
function parseDateString(s) {
  if (!s) return null;
  const isoRegex = /^\d{4}-\d{2}-\d{2}$/;
  const dmyRegex = /^\d{2}[-/]\d{2}[-/]\d{4}$/;

  if (isoRegex.test(s)) return new Date(s + "T00:00:00");
  if (dmyRegex.test(s)) {
    const [dd, mm, yyyy] = s.split(/[-/]/);
    return new Date(Number(yyyy), Number(mm) - 1, Number(dd));
  }

  // fallback
  const d = new Date(s);
  return isNaN(d) ? null : d;
}

function formatXAxisTick(isoDate) {
  const d = new Date(isoDate);
  return d.toLocaleDateString("en-GB", { month: "short", year: "2-digit" });
}

function formatTooltipLabel(isoDate) {
  const d = new Date(isoDate);
  return d.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function EquityAndDrawdown({ data = [] }) {
  const [filter, setFilter] = useState("all"); // "all" or "quarterly"
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  // 1) Preprocess: parse dates and produce ISO date string for recharts x-axis.
  const processed = useMemo(() => {
    const arr = data
      .map((row) => {
        const parsed = parseDateString(row.date);
        if (!parsed) return null;
        parsed.setHours(0, 0, 0, 0);
        const iso = parsed.toISOString().slice(0, 10);
        return {
          ...row,
          parsedDate: parsed,
          dateISO: iso,
        };
      })
      .filter(Boolean)
      .sort((a, b) => a.parsedDate - b.parsedDate);
    return arr;
  }, [data]);

  // 2) Filter + optional "quarterly" sampling
  const finalData = useMemo(() => {
    if (!processed.length) return [];

    let result = [...processed];

    if (fromDate) {
      const f = new Date(fromDate + "T00:00:00");
      f.setHours(0, 0, 0, 0);
      result = result.filter((r) => r.parsedDate >= f);
    }
    if (toDate) {
      const t = new Date(toDate + "T23:59:59");
      t.setHours(23, 59, 59, 999);
      result = result.filter((r) => r.parsedDate <= t);
    }

    if (!result.length) return [];

    if (filter === "quarterly") {
      const min = result[0].parsedDate;
      const max = result[result.length - 1].parsedDate;

      let qMonth = Math.floor(min.getMonth() / 3) * 3;
      let q = new Date(min.getFullYear(), qMonth, 1);
      if (q < min) q = new Date(q.getFullYear(), q.getMonth() + 3, 1);

      const picks = [];
      picks.push(result[0]);

      while (q <= max) {
        let nearest = result[0];
        let bestDiff = Math.abs(result[0].parsedDate - q);
        for (let i = 1; i < result.length; i++) {
          const diff = Math.abs(result[i].parsedDate - q);
          if (diff < bestDiff) {
            bestDiff = diff;
            nearest = result[i];
          }
        }
        picks.push(nearest);
        q = new Date(q.getFullYear(), q.getMonth() + 3, 1);
      }

      picks.push(result[result.length - 1]);

      const seen = new Set();
      const unique = [];
      for (const p of picks) {
        if (!seen.has(p.dateISO)) {
          seen.add(p.dateISO);
          unique.push(p);
        }
      }
      unique.sort((a, b) => a.parsedDate - b.parsedDate);

      return unique.map((r) => ({
        ...r,
        date: r.dateISO,
        nav: Number(r.nav),
        drawdown: Number(r.drawdown),
      }));
    }

    return result.map((r) => ({
      ...r,
      date: r.dateISO,
      nav: Number(r.nav),
      drawdown: Number(r.drawdown),
    }));
  }, [processed, filter, fromDate, toDate]);

  const resetFilters = () => {
    setFromDate("");
    setToDate("");
    setFilter("all");
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-md mb-8 w-full max-w-full overflow-x-auto">
      {/* Header + controls */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
        <div className="min-w-[200px]">
          <h3 className="text-lg font-semibold">Equity curve</h3>
           <p className="text-sm text-gray-500">
    Live since{" "}
    {fromDate
      ? fromDate
      : processed.length
      ? processed[0].dateISO
      : "N/A"}
  </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <label className="text-sm text-gray-600">From</label>
            <input
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              className="px-2 py-1 border rounded-md text-sm w-full sm:w-auto"
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <label className="text-sm text-gray-600">To</label>
            <input
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              className="px-2 py-1 border rounded-md text-sm w-full sm:w-auto"
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={() => setFilter("all")}
              className={`px-3 py-1 rounded-md text-sm flex-1 sm:flex-none ${
                filter === "all" ? "bg-green-600 text-white" : "bg-gray-100"
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilter("quarterly")}
              className={`px-3 py-1 rounded-md text-sm flex-1 sm:flex-none ${
                filter === "quarterly" ? "bg-green-600 text-white" : "bg-gray-100"
              }`}
            >
              Quarterly
            </button>
          </div>

          <button
            onClick={resetFilters}
            className="px-3 py-1 rounded-md text-sm bg-gray-50 text-gray-700 border w-full sm:w-auto"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Chart wrapper for small screens */}
      <div className="w-full h-[200px] sm:h-[300px] lg:h-[420px]">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={finalData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              dataKey="date"
              tickFormatter={formatXAxisTick}
              minTickGap={20}
              angle={window.innerWidth < 500 ? -30 : 0} // rotate labels on very small screens
              textAnchor={window.innerWidth < 500 ? "end" : "middle"}
            />
            <YAxis yAxisId="left" tickFormatter={(v) => v} />
            <YAxis
              yAxisId="right"
              orientation="right"
              domain={["dataMin", 0]}
              tickFormatter={(v) => `${v}`}
            />
            <Tooltip labelFormatter={formatTooltipLabel} />
            <Legend verticalAlign="top" height={36} />
            <Line
              type="monotone"
              dataKey="nav"
              stroke="#16a34a"
              strokeWidth={2}
              dot={false}
              yAxisId="left"
              name="NAV"
              isAnimationActive={false}
            />
            <Area
              type="monotone"
              dataKey="drawdown"
              stroke="#dc2626"
              fill="#fee2e2"
              yAxisId="right"
              name="Drawdown"
              isAnimationActive={false}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {finalData.length === 0 && (
        <p className="text-sm text-red-500 mt-3">
          No data available for the selected range.
        </p>
      )}
    </div>
  );
}
