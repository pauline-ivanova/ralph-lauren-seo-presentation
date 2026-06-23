import type { TooltipContentProps, TooltipValueType } from "recharts";
import { CHART_TOOLTIP_STYLE } from "@/lib/chart-theme";

const TOOLTIP_VALUE_COLORS: Record<string, string> = {
  google: "#F5F5F0",
  pinterest: "#C5A059",
  interest: "#C5A059",
};

function tooltipValueColor(dataKey: unknown, stroke: string | undefined) {
  const key = dataKey != null ? String(dataKey) : "";

  if (key && TOOLTIP_VALUE_COLORS[key]) {
    return TOOLTIP_VALUE_COLORS[key];
  }

  if (stroke === "#041E3A") {
    return "#F5F5F0";
  }

  return stroke ?? "#F5F5F0";
}

export function ChartTooltip({
  active,
  payload,
  label,
}: TooltipContentProps<TooltipValueType>) {
  if (!active || !payload?.length) {
    return null;
  }

  return (
    <div style={CHART_TOOLTIP_STYLE} className="rounded-md px-3 py-2 shadow-sm">
      <p className="mb-1.5 text-xs font-medium text-[#F5F5F0]/80">{label}</p>
      <ul className="space-y-0.5">
        {payload.map((entry) => (
          <li key={String(entry.dataKey ?? entry.name)} className="text-xs">
            <span className="text-[#F5F5F0]/70">{entry.name}</span>
            <span className="mx-1 text-[#F5F5F0]/40">:</span>
            <span style={{ color: tooltipValueColor(entry.dataKey, entry.color) }}>{entry.value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
