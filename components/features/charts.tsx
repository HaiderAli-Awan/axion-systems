"use client";

import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import { uptimeData, incidentData } from "@/lib/data";

const ACCENT = "#4F86FB";
const SIGNAL = "#34E0D4";
const GRID = "#1C2740";

export function UptimeChart() {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={uptimeData} margin={{ top: 10, right: 8, left: -18, bottom: 0 }}>
          <defs>
            <linearGradient id="upGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={ACCENT} stopOpacity={0.5} />
              <stop offset="100%" stopColor={ACCENT} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke={GRID} vertical={false} />
          <XAxis dataKey="month" tickLine={false} axisLine={false} />
          <YAxis
            domain={[99.985, 100]}
            tickLine={false}
            axisLine={false}
            tickFormatter={(v) => `${v}%`}
          />
          <Tooltip
            formatter={(v: number) => [`${v}%`, "Uptime"]}
            cursor={{ stroke: GRID }}
          />
          <ReferenceLine y={99.99} stroke={SIGNAL} strokeDasharray="4 4" />
          <Area
            type="monotone"
            dataKey="uptime"
            stroke={ACCENT}
            strokeWidth={2.5}
            fill="url(#upGrad)"
            dot={{ r: 3, fill: ACCENT }}
            activeDot={{ r: 5 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function IncidentChart() {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={incidentData} margin={{ top: 10, right: 8, left: -18, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={GRID} vertical={false} />
          <XAxis dataKey="quarter" tickLine={false} axisLine={false} />
          <YAxis tickLine={false} axisLine={false} />
          <Tooltip cursor={{ fill: "rgba(79,134,251,0.06)" }} />
          <Bar dataKey="detected" name="Threats detected" fill={ACCENT} radius={[4, 4, 0, 0]} maxBarSize={26} />
          <Bar dataKey="contained" name="Contained" fill={SIGNAL} radius={[4, 4, 0, 0]} maxBarSize={26} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

const roiData = [
  { month: "M0", legacy: 100, axion: 100 },
  { month: "M6", legacy: 104, axion: 88 },
  { month: "M12", legacy: 109, axion: 74 },
  { month: "M18", legacy: 113, axion: 66 },
  { month: "M24", legacy: 118, axion: 61 },
];

export function ROIChart() {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={roiData} margin={{ top: 10, right: 8, left: -18, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={GRID} vertical={false} />
          <XAxis dataKey="month" tickLine={false} axisLine={false} />
          <YAxis tickLine={false} axisLine={false} tickFormatter={(v) => `${v}`} />
          <Tooltip cursor={{ stroke: GRID }} />
          <Line type="monotone" dataKey="legacy" name="Legacy run-rate (index)" stroke="#64748b" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="axion" name="With Axion (index)" stroke={SIGNAL} strokeWidth={2.5} dot={{ r: 3, fill: SIGNAL }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
