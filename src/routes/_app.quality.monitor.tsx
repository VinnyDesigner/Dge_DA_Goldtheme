import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { PageHeader } from "@/components/app/PageHeader";
import { Surface } from "@/components/app/Surface";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  RefreshCw,
  Search,
  Folder,
  Target,
  Percent,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Clock,
  ListChecks,
  AlertOctagon,
  ArrowLeftRight,
  Download,
  Filter,
} from "lucide-react";

export const Route = createFileRoute("/_app/quality/monitor")({
  head: () => ({
    meta: [
      { title: "Data Quality Monitor — Data Automation Studio" },
      { name: "description", content: "Live quality signals and pass-rate trends." },
    ],
  }),
  component: DataQualityPage,
});

interface MetricCardProps {
  label: string;
  value: string | number;
  subValue?: string;
  icon: any;
}

function MetricCard({ label, value, subValue, icon: Icon }: MetricCardProps) {
  return (
    <div className="flex flex-col justify-between rounded-xl border border-border/60 bg-white p-4 shadow-xs transition-all hover:border-primary/30">
      <div className="flex items-start justify-between">
        <span className="text-[12px] font-bold uppercase tracking-wider text-foreground/50">
          {label}
        </span>
        <Icon className="h-4 w-4 text-[#B88A2A]" />
      </div>
      <div className="mt-2.5 flex items-baseline gap-1.5">
        <span className="text-2xl font-bold tracking-tight text-foreground">
          {value}
        </span>
        {subValue && (
          <span className="text-[12px] font-semibold text-muted-foreground">
            {subValue}
          </span>
        )}
      </div>
    </div>
  );
}

const INITIAL_DELIVERIES = [
  {
    code: "DEMO-WF-1042",
    stakeholder: "Abu Dhabi Digital Authority",
    status: "QA not run",
    passRate: "—",
    passed: "—",
    failed: "—",
    warned: "—",
    failures: "—",
    transforms: "—",
    completed: "—"
  }
];

function DataQualityPage() {
  const [search, setSearch] = useState("");

  const filteredRows = useMemo(() => {
    return INITIAL_DELIVERIES.filter((r) => {
      const matchSearch =
        r.code.toLowerCase().includes(search.toLowerCase()) ||
        r.stakeholder.toLowerCase().includes(search.toLowerCase());
      return matchSearch;
    });
  }, [search]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Data Quality"
        description="QA/QC results across all deliveries — status, metrics, and per-delivery detail."
        actions={
          <Button variant="outline" className="flex items-center gap-1.5 border-border/80 bg-white">
            <RefreshCw className="h-3.5 w-3.5 text-primary" />
            <span>Refresh</span>
          </Button>
        }
      />

      {/* Row 1 Metrics: 6 columns */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-6">
        <MetricCard label="Deliveries" value="1" icon={Folder} />
        <MetricCard label="QA Coverage" value="0%" subValue="0/1" icon={Target} />
        <MetricCard label="Pass Rate" value="—" icon={Percent} />
        <MetricCard label="Passed" value="0" icon={CheckCircle} />
        <MetricCard label="Failed" value="0" icon={XCircle} />
        <MetricCard label="Partial" value="0" icon={AlertTriangle} />
      </div>

      {/* Row 2 Metrics: 4 columns */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 xl:grid-cols-4">
        <MetricCard label="Pending QA" value="1" icon={Clock} />
        <MetricCard label="Rules Run" value="0" icon={ListChecks} />
        <MetricCard label="Failures" value="0" icon={AlertOctagon} />
        <MetricCard label="Transforms" value="0" icon={ArrowLeftRight} />
      </div>

      {/* Search & Filter Row */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search delivery code or stakeholder..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 bg-white"
          />
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="flex items-center gap-2 border-border/80 bg-white">
            <Filter className="h-4 w-4 text-primary" />
            <span>All Statuses</span>
          </Button>
        </div>
      </div>

      {/* Deliveries Table */}
      <Surface className="overflow-hidden">
        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full min-w-[1000px] border-collapse text-[15px]">
            <thead>
              <tr className="border-b border-border/60 text-muted-foreground bg-[#F4F1EA]/40">
                <th className="py-3 px-4 text-left font-semibold uppercase tracking-wider text-[12px]">Delivery</th>
                <th className="py-3 px-4 text-left font-semibold uppercase tracking-wider text-[12px]">Stakeholder</th>
                <th className="py-3 px-4 text-left font-semibold uppercase tracking-wider text-[12px]">Status</th>
                <th className="py-3 px-4 text-left font-semibold uppercase tracking-wider text-[12px]">Pass Rate</th>
                <th className="py-3 px-4 text-left font-semibold uppercase tracking-wider text-[12px]">Passed</th>
                <th className="py-3 px-4 text-left font-semibold uppercase tracking-wider text-[12px]">Failed</th>
                <th className="py-3 px-4 text-left font-semibold uppercase tracking-wider text-[12px]">Warned</th>
                <th className="py-3 px-4 text-left font-semibold uppercase tracking-wider text-[12px]">Failures</th>
                <th className="py-3 px-4 text-left font-semibold uppercase tracking-wider text-[12px]">Transforms</th>
                <th className="py-3 px-4 text-left font-semibold uppercase tracking-wider text-[12px]">Completed</th>
                <th className="py-3 px-4 text-right font-semibold uppercase tracking-wider text-[12px] pr-6">Export</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/40">
              {filteredRows.map((r) => (
                <tr key={r.code} className="group transition-colors hover:bg-foreground/[0.01]">
                  <td className="py-3.5 px-4 font-mono font-semibold text-foreground">{r.code}</td>
                  <td className="py-3.5 px-4 font-medium text-foreground/80">{r.stakeholder}</td>
                  <td className="py-3.5 px-4">
                    <span className="rounded-full bg-foreground/5 border border-foreground/10 px-2.5 py-0.5 text-[13px] font-semibold text-foreground/60">
                      {r.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-muted-foreground font-mono">{r.passRate}</td>
                  <td className="py-3.5 px-4 text-muted-foreground font-mono">{r.passed}</td>
                  <td className="py-3.5 px-4 text-muted-foreground font-mono">{r.failed}</td>
                  <td className="py-3.5 px-4 text-muted-foreground font-mono">{r.warned}</td>
                  <td className="py-3.5 px-4 text-muted-foreground font-mono">{r.failures}</td>
                  <td className="py-3.5 px-4 text-muted-foreground font-mono">{r.transforms}</td>
                  <td className="py-3.5 px-4 text-muted-foreground font-mono">{r.completed}</td>
                  <td className="py-3.5 px-4 text-right pr-6">
                    <button className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border/60 bg-white text-primary hover:bg-accent/10 transition-colors shadow-2xs">
                      <Download className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredRows.length === 0 && (
                <tr>
                  <td colSpan={11} className="py-8 text-center text-muted-foreground">
                    No deliveries match your search query.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Footer pagination */}
        <div className="flex items-center justify-between border-t border-border/60 px-4 py-3 text-[14px] text-muted-foreground">
          <span className="font-medium">{filteredRows.length} {filteredRows.length === 1 ? 'delivery' : 'deliveries'}</span>
          <div className="flex items-center gap-1.5">
            <span className="mr-2">Page 1 of 1</span>
            <Button variant="outline" size="sm" className="h-8 px-2 border-border/60 bg-white text-foreground/70" disabled>
              Prev
            </Button>
            <Button variant="outline" size="sm" className="h-8 px-2 border-border/60 bg-white text-foreground/70" disabled>
              Next
            </Button>
          </div>
        </div>
      </Surface>
    </div>
  );
}
