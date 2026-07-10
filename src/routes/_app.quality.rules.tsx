import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { PageHeader } from "@/components/app/PageHeader";
import { Surface } from "@/components/app/Surface";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Search,
  Plus,
  Filter,
  Eye,
  Power,
  Trash2,
  ChevronLeft,
  ChevronRight,
  Database,
  Sliders,
  Compass,
  Link,
  GitBranch,
  CheckCircle,
} from "lucide-react";

export const Route = createFileRoute("/_app/quality/rules")({
  head: () => ({
    meta: [
      { title: "Validation Rules — Data Automation Studio" },
      { name: "description", content: "Rule builder for schema, statistical and geospatial checks." },
    ],
  }),
  component: QualityRulesPage,
});

interface RuleItem {
  id: string;
  name: string;
  description: string;
  appliesTo: string;
  category: string;
  severity: "Error" | "Warning" | "Info";
  enabled: boolean;
}

// 1. BASE RULES (10)
const BASE_RULES: RuleItem[] = [
  {
    id: "RULE_01",
    name: "Verify Geodatabase Availability",
    description: "Scans AGENCY_FOLDER_PATH for .gdb and .mdb files. Copies the found GDB to WORKING_FOLDER. Fails if no GDB found.",
    appliesTo: "ALL",
    category: "Schema",
    severity: "Error",
    enabled: true,
  },
  {
    id: "RULE_02",
    name: "Verify Layers Availability",
    description: "This rule verifies the geodatabase layers availability.",
    appliesTo: "ALL",
    category: "Schema",
    severity: "Error",
    enabled: true,
  },
  {
    id: "RULE_03",
    name: "Match Layers with FGDS",
    description: "Compares incoming layer names against the FGDS standard layer list.",
    appliesTo: "ALL",
    category: "Schema",
    severity: "Warning",
    enabled: true,
  },
  {
    id: "RULE_04",
    name: "Verify Disk Space",
    description: "Checks whether sufficient disk space is available before processing by comparing free space with the estimated geodatabase size.",
    appliesTo: "ALL",
    category: "Schema",
    severity: "Warning",
    enabled: true,
  },
  {
    id: "RULE_05",
    name: "Record Layer Schema",
    description: "For each layer, reads all fields and inserts field records — field name, type, length, domain name.",
    appliesTo: "ALL",
    category: "Schema",
    severity: "Info",
    enabled: true,
  },
  {
    id: "RULE_06",
    name: "Record Feature Count",
    description: "Counts features per layer via IFeatureClass.FeatureCount(Nothing) and stores counts.",
    appliesTo: "ALL",
    category: "Schema",
    severity: "Info",
    enabled: true,
  },
  {
    id: "RULE_07",
    name: "Verify Layers Projection",
    description: "Reads ISpatialReference from each layer's GeometryDef. Compares against GCS_WGS_1984_WKT. Records PASS/FAIL per layer.",
    appliesTo: "ALL",
    category: "Schema",
    severity: "Error",
    enabled: true,
  },
  {
    id: "RULE_08",
    name: "Verify Layer Geometry Type",
    description: "Checks esriGeometryType of each layer against the expected geometry type stored in the FGDS schema. Records PASS/FAIL.",
    appliesTo: "ALL",
    category: "Schema",
    severity: "Error",
    enabled: true,
  },
  {
    id: "RULE_09",
    name: "Verify Layer Coverage Area",
    description: "Performs a spatial query to verify that layer features are spatially within the agency's expected coverage extent.",
    appliesTo: "ALL",
    category: "Schema",
    severity: "Warning",
    enabled: true,
  },
  {
    id: "RULE_10",
    name: "Empty Layer Check",
    description: "Detects feature classes and tables with zero records.",
    appliesTo: "ALL",
    category: "Schema",
    severity: "Warning",
    enabled: true,
  },
];

// 2. ATTRIBUTE RULES (13)
const ATTRIBUTE_RULES: RuleItem[] = [
  {
    id: "RULE_11",
    name: "Record Null / Zero Values",
    description: "Iterates all features and all fields. Counts null values and zero numeric values per field. Records counts to results table.",
    appliesTo: "ALL",
    category: "Field Validation",
    severity: "Info",
    enabled: true,
  },
  {
    id: "RULE_12",
    name: "Verify Layer Invalid Characters",
    description: "Scans text field values for invalid characters (non-printable, special characters defined in config). Records violating features.",
    appliesTo: "ALL",
    category: "Field Validation",
    severity: "Warning",
    enabled: true,
  },
  {
    id: "RULE_13",
    name: "Verify Field Duplicate Values",
    description: "Detects duplicate values across the entire feature class. Records duplicate pairs.",
    appliesTo: "ALL",
    category: "Field Validation",
    severity: "Warning",
    enabled: true,
  },
  {
    id: "RULE_14",
    name: "Field Should Not Be Null",
    description: "For mandatory fields defined in the schema; checks that no feature has a null value. Records violations.",
    appliesTo: "ALL",
    category: "Field Validation",
    severity: "Error",
    enabled: true,
  },
  {
    id: "RULE_15",
    name: "Validate Email Format",
    description: "Automatically identifies candidate fields based on commonly used field names or aliases (e.g. EMAIL, EMAIL_ID, E_MAIL, CONTACT_EMAIL) and validates their values against a standard email format. Records features containing invalid email addresses.",
    appliesTo: "ALL",
    category: "Field Validation",
    severity: "Error",
    enabled: true,
  },
  {
    id: "RULE_16",
    name: "Validate Phone Format (UAE)",
    description: "Automatically identifies candidate fields based on commonly used field names or aliases (e.g. PHONE, MOBILE, TEL) and validates their values against the supported UAE telephone number format. Records features containing invalid phone numbers.",
    appliesTo: "ALL",
    category: "Field Validation",
    severity: "Warning",
    enabled: true,
  },
  {
    id: "RULE_17",
    name: "Verify Leading / Trailing Spaces",
    description: "Automatically identifies text fields and checks for values containing leading or trailing spaces. Records features containing unnecessary whitespace at the beginning or end of text values.",
    appliesTo: "ALL",
    category: "Field Validation",
    severity: "Warning",
    enabled: true,
  },
  {
    id: "RULE_18",
    name: "Validate Postal Code (UAE)",
    description: "Automatically identifies candidate fields based on commonly used field names or aliases (e.g. POSTAL_CODE, ZIP_CODE, PIN_CODE, ZIP) and validates their values against the configured postal code format. Records features containing invalid postal code values.",
    appliesTo: "ALL",
    category: "Field Validation",
    severity: "Warning",
    enabled: true,
  },
  {
    id: "RULE_19",
    name: "Verify Field Types Match",
    description: "Compares the data type of each field with the expected FGDS schema and records mismatched field types.",
    appliesTo: "ALL",
    category: "Field Validation",
    severity: "Error",
    enabled: true,
  },
  {
    id: "RULE_20",
    name: "Verify Unique Field Value (Unique ID)",
    description: "Finds rows in feature classes and stand-alone tables that contain nonunique values in a field or a list of fields that are editable.",
    appliesTo: "ALL",
    category: "Field Validation",
    severity: "Error",
    enabled: true,
  },
  {
    id: "RULE_21",
    name: "Verify Layer Domain Values",
    description: "For fields with Domain assigned: reads all coded domain values, checks every feature's field value against the domain. Records non-conforming values.",
    appliesTo: "ALL",
    category: "Field Validation",
    severity: "Error",
    enabled: true,
  },
  {
    id: "RULE_22",
    name: "Verify Subtype",
    description: "Finds features with improper or null subtype values.",
    appliesTo: "ALL",
    category: "Field Validation",
    severity: "Warning",
    enabled: true,
  },
  {
    id: "RULE_23",
    name: "Verify Relationship",
    description: "Finds rows in feature classes and stand-alone tables that violate cardinality or relationship rules defined in a Relationship class.",
    appliesTo: "ALL",
    category: "Field Validation",
    severity: "Error",
    enabled: true,
  },
];

// 3. SPATIAL RULES (20)
const SPATIAL_RULES: RuleItem[] = [
  {
    id: "RULE_24",
    name: "Cutbacks",
    description: "Finds segments where the angle between segments in a polygon or polyline is below a specified minimum value.",
    appliesTo: "POLYLINE / POLYGON",
    category: "Geometry",
    severity: "Warning",
    enabled: true,
  },
  {
    id: "RULE_25",
    name: "Duplicate Vertex",
    description: "Finds vertices from the same feature that are collocated or within a specified tolerance of one another.",
    appliesTo: "ALL",
    category: "Geometry",
    severity: "Warning",
    enabled: true,
  },
  {
    id: "RULE_26",
    name: "Nonlinear Segment",
    description: "Finds polyline or polygon features that contain nonlinear segments such as arcs and curves.",
    appliesTo: "POLYLINE / POLYGON",
    category: "Geometry",
    severity: "Info",
    enabled: true,
  },
  {
    id: "RULE_27",
    name: "Must Be Larger Than Cluster Tolerance",
    description: "Cluster tolerance is the minimum distance between vertices of features. Vertices within cluster tolerance are defined as coincident and are snapped together; any polyline or polygon feature that would collapse when validating topology is an error.",
    appliesTo: "ALL",
    category: "Topology",
    severity: "Error",
    enabled: true,
  },
  {
    id: "RULE_28",
    name: "Duplicate Feature",
    description: "Finds features that contain duplicate geometry and attribute values.",
    appliesTo: "ALL",
    category: "Geometry",
    severity: "Warning",
    enabled: true,
  },
  {
    id: "RULE_29",
    name: "Unnecessary Nodes",
    description: "Finds polyline features that share a node and have matching (identical) attribute values in editable fields; such pseudo nodes can often be merged without loss of information.",
    appliesTo: "POLYLINE",
    category: "Geometry",
    severity: "Info",
    enabled: true,
  },
  {
    id: "RULE_30",
    name: "Find Dangles",
    description: "Finds polyline endpoints that are not connected to other polyline or polygon features within a specified tolerance.",
    appliesTo: "POLYLINE",
    category: "Topology",
    severity: "Warning",
    enabled: true,
  },
  {
    id: "RULE_31",
    name: "Multipart Polyline",
    description: "Finds polyline features with more than one part.",
    appliesTo: "POLYLINE",
    category: "Geometry",
    severity: "Warning",
    enabled: true,
  },
  {
    id: "RULE_32",
    name: "Find Disconnected Polylines (Orphans)",
    description: "Finds polyline features that are not connected to other features in the same or other data sources.",
    appliesTo: "POLYLINE",
    category: "Topology",
    severity: "Warning",
    enabled: true,
  },
  {
    id: "RULE_33",
    name: "Polyline or Path Closes on Self",
    description: "Finds paths or lines in polyline features that close themselves.",
    appliesTo: "POLYLINE",
    category: "Geometry",
    severity: "Warning",
    enabled: true,
  },
  {
    id: "RULE_34",
    name: "Evaluate Polyline Length",
    description: "Finds polyline segments, parts, or features that have a length within a specified tolerance.",
    appliesTo: "POLYLINE",
    category: "Geometry",
    severity: "Info",
    enabled: true,
  },
  {
    id: "RULE_35",
    name: "Must Not Self-Intersect",
    description: "Lines must not cross or overlap themselves within a feature class or subtype. Lines can touch themselves and touch, intersect, and overlap other lines.",
    appliesTo: "POLYLINE",
    category: "Topology",
    severity: "Error",
    enabled: true,
  },
  {
    id: "RULE_36",
    name: "Must Not Self-Overlap",
    description: "Lines must not overlap themselves within a feature class or subtype. Lines can touch, intersect, and overlap lines in another feature class or subtype.",
    appliesTo: "POLYLINE",
    category: "Topology",
    severity: "Error",
    enabled: true,
  },
  {
    id: "RULE_37",
    name: "Multipart Polygon",
    description: "Finds polygon features with more than one part.",
    appliesTo: "POLYGON",
    category: "Geometry",
    severity: "Warning",
    enabled: true,
  },
  {
    id: "RULE_38",
    name: "Polygon Overlap",
    description: "Finds overlaps between polygon features that are below a specified thinness ratio.",
    appliesTo: "POLYGON",
    category: "Topology",
    severity: "Error",
    enabled: true,
  },
  {
    id: "RULE_39",
    name: "Polygon Gap Is Sliver",
    description: "Finds gaps between two polygon features that are below a specified thinness ratio.",
    appliesTo: "POLYGON",
    category: "Topology",
    severity: "Warning",
    enabled: true,
  },
  {
    id: "RULE_40",
    name: "Polygon Is Sliver",
    description: "Finds polygons below a specified thinness ratio (T) and optionally whose area is within a specified threshold.",
    appliesTo: "POLYGON",
    category: "Geometry",
    severity: "Warning",
    enabled: true,
  },
  {
    id: "RULE_41",
    name: "Unnecessary Polygon Boundaries",
    description: "Find shared polygon boundaries with identical attribution.",
    appliesTo: "POLYGON",
    category: "Geometry",
    severity: "Info",
    enabled: true,
  },
  {
    id: "RULE_42",
    name: "Evaluate Polygon Perimeter and Area",
    description: "Find polygons whose area or perimeter is within a specified range.",
    appliesTo: "POLYGON",
    category: "Geometry",
    severity: "Info",
    enabled: true,
  },
  {
    id: "RULE_43",
    name: "Unclosed Polygon",
    description: "Find unclosed polygon rings.",
    appliesTo: "POLYGON",
    category: "Geometry",
    severity: "Error",
    enabled: true,
  },
];

// 4. CONSISTENCY RULES (3)
const CONSISTENCY_RULES: RuleItem[] = [
  {
    id: "RULE_44",
    name: "Missing Layers in Current Delivery",
    description: "Compares the list of layers in the current delivery against the FGDS expected layer list. Reports layers that are missing from the current delivery but were present previously.",
    appliesTo: "ALL",
    category: "Consistency",
    severity: "Error",
    enabled: true,
  },
  {
    id: "RULE_45",
    name: "Missing Fields in Current Delivery",
    description: "For each layer that is present, compares its field list against the FGDS schema definition. Reports fields that are missing or have changed type.",
    appliesTo: "ALL",
    category: "Consistency",
    severity: "Error",
    enabled: true,
  },
  {
    id: "RULE_46",
    name: "Feature Count Comparison with Previous Delivery",
    description: "Compares the feature count for each layer in this delivery against the count recorded in the previous delivery. Reports layers where count dropped significantly.",
    appliesTo: "ALL",
    category: "Consistency",
    severity: "Warning",
    enabled: true,
  },
];

// 5. TRANSFORMATION RULES (3)
const TRANSFORMATION_RULES: RuleItem[] = [
  {
    id: "RULE_47",
    name: "Fix Geometry Errors",
    description: "Runs the ArcGIS Repair Geometry geoprocessing tool on each layer to fix invalid geometry before further processing.",
    appliesTo: "ALL",
    category: "Transformation",
    severity: "Warning",
    enabled: true,
  },
  {
    id: "RULE_48",
    name: "Reproject Layer",
    description: "Runs the ArcGIS Project geoprocessing tool on each layer to reproject from the source CRS to GCS WGS 1984 (GCS_WGS_1984_WKT).",
    appliesTo: "ALL",
    category: "Transformation",
    severity: "Warning",
    enabled: true,
  },
  {
    id: "RULE_49",
    name: "Rename Layers FGDS Standard",
    description: "Renames layers in the GDB to match the FGDS canonical naming standard.",
    appliesTo: "ALL",
    category: "Transformation",
    severity: "Info",
    enabled: true,
  },
];

// 6. STANDARDIZATION RULES (1)
const STANDARDIZATION_RULES: RuleItem[] = [
  {
    id: "RULE_50",
    name: "Add Clearinghouse FID",
    description: "Adds the CH_FID field to every layer in the GDB. Assigns sequential integer values starting from 1. This is the ADSDI mandatory tracking field that uniquely identifies each feature in the clearinghouse.",
    appliesTo: "ALL",
    category: "Standardization",
    severity: "Info",
    enabled: true,
  },
];

const TABS = [
  { id: "base", label: "Base Rules", count: 10, data: BASE_RULES },
  { id: "attribute", label: "Attribute Rules", count: 13, data: ATTRIBUTE_RULES },
  { id: "spatial", label: "Spatial Rules", count: 20, data: SPATIAL_RULES },
  { id: "consistency", label: "Data Consistency Rules", count: 3, data: CONSISTENCY_RULES },
  { id: "transformation", label: "Transformation Rules", count: 3, data: TRANSFORMATION_RULES },
  { id: "standardization", label: "Data Standardization Rules", count: 1, data: STANDARDIZATION_RULES },
];

function QualityRulesPage() {
  const [activeTab, setActiveTab] = useState("base");
  const [search, setSearch] = useState("");
  const [rules, setRules] = useState<Record<string, RuleItem[]>>({
    base: BASE_RULES,
    attribute: ATTRIBUTE_RULES,
    spatial: SPATIAL_RULES,
    consistency: CONSISTENCY_RULES,
    transformation: TRANSFORMATION_RULES,
    standardization: STANDARDIZATION_RULES,
  });

  const activeRulesList = useMemo(() => {
    return rules[activeTab] || [];
  }, [rules, activeTab]);

  const filteredRules = useMemo(() => {
    return activeRulesList.filter((r) => {
      return (
        r.name.toLowerCase().includes(search.toLowerCase()) ||
        r.id.toLowerCase().includes(search.toLowerCase()) ||
        r.description.toLowerCase().includes(search.toLowerCase())
      );
    });
  }, [activeRulesList, search]);

  const stats = useMemo(() => {
    const list = rules[activeTab] || [];
    const total = list.length;
    const enabled = list.filter((r) => r.enabled).length;
    const disabled = total - enabled;
    return { total, enabled, disabled, passing: 0, failing: 0 };
  }, [rules, activeTab]);

  const toggleRule = (id: string) => {
    setRules((prev) => {
      const tabData = prev[activeTab] || [];
      const updated = tabData.map((r) => (r.id === id ? { ...r, enabled: !r.enabled } : r));
      return { ...prev, [activeTab]: updated };
    });
  };

  const deleteRule = (id: string) => {
    setRules((prev) => {
      const tabData = prev[activeTab] || [];
      const updated = tabData.filter((r) => r.id !== id);
      return { ...prev, [activeTab]: updated };
    });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Data Quality Rules"
        description="Manage the enterprise rule library — base, attribute, spatial, consistency, transformation and standardization checks."
      />

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-5">
        {/* TOTAL */}
        <div className="rounded-xl border border-border/60 bg-white p-4.5 shadow-xs">
          <div className="text-[12px] font-bold uppercase tracking-wider text-foreground/50">Total</div>
          <div className="mt-2 text-3xl font-bold tracking-tight text-foreground">{stats.total}</div>
        </div>
        {/* ENABLED */}
        <div className="rounded-xl border border-success/20 bg-success/5 p-4.5 shadow-xs">
          <div className="text-[12px] font-bold uppercase tracking-wider text-success/80">Enabled</div>
          <div className="mt-2 text-3xl font-bold tracking-tight text-success">{stats.enabled}</div>
        </div>
        {/* PASSING */}
        <div className="rounded-xl border border-info/20 bg-info/5 p-4.5 shadow-xs">
          <div className="text-[12px] font-bold uppercase tracking-wider text-info/80">Passing</div>
          <div className="mt-2 text-3xl font-bold tracking-tight text-info">{stats.passing}</div>
        </div>
        {/* FAILING */}
        <div className="rounded-xl border border-danger/20 bg-danger/5 p-4.5 shadow-xs">
          <div className="text-[12px] font-bold uppercase tracking-wider text-danger/80">Failing</div>
          <div className="mt-2 text-3xl font-bold tracking-tight text-danger">{stats.failing}</div>
        </div>
        {/* DISABLED */}
        <div className="rounded-xl border border-border/60 bg-foreground/[0.02] p-4.5 shadow-xs">
          <div className="text-[12px] font-bold uppercase tracking-wider text-foreground/40">Disabled</div>
          <div className="mt-2 text-3xl font-bold tracking-tight text-muted-foreground">{stats.disabled}</div>
        </div>
      </div>

      {/* Surface Card Container for tabs and table */}
      <Surface className="overflow-hidden p-0">
        {/* Tab Headers Scroll list */}
        <div className="border-b border-border/60 bg-[#FCFAF6]/60 px-4">
          <div className="flex overflow-x-auto scrollbar-none gap-6 py-2.5">
            {TABS.map((t) => {
              const isActive = activeTab === t.id;
              const tabCount = rules[t.id]?.length ?? t.count;
              return (
                <button
                  key={t.id}
                  onClick={() => {
                    setActiveTab(t.id);
                    setSearch("");
                  }}
                  className={`relative py-1.5 px-1 text-[15px] font-semibold transition-all whitespace-nowrap ${
                    isActive
                      ? "text-primary border-b-2 border-primary"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    {t.label}
                    <span className={`rounded-full px-1.5 py-0.25 text-[12px] ${
                      isActive ? "bg-primary/10 text-primary" : "bg-foreground/5 text-muted-foreground"
                    }`}>
                      {tabCount}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Filter bar inside card */}
        <div className="p-4 flex flex-col gap-3 sm:flex-row sm:items-center border-b border-border/40 bg-white">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search rules by name, ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 bg-white"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="outline" size="sm" className="h-9 gap-1.5 border-border/60 bg-white text-[14px]">
              <Filter className="h-3.5 w-3.5 text-primary" />
              <span>All Categories</span>
            </Button>
            <Button variant="outline" size="sm" className="h-9 gap-1.5 border-border/60 bg-white text-[14px]">
              <Filter className="h-3.5 w-3.5 text-primary" />
              <span>All Severities</span>
            </Button>
            <Button variant="outline" size="sm" className="h-9 gap-1.5 border-border/60 bg-white text-[14px]">
              <Filter className="h-3.5 w-3.5 text-primary" />
              <span>All Statuses</span>
            </Button>
            <Button size="sm" className="h-9 bg-gradient-to-r from-[#B88A2A] to-[#A67922] text-white shadow-2xs font-semibold">
              <Plus className="mr-1 h-4 w-4" />
              Add Custom Rule
            </Button>
          </div>
        </div>

        {/* Rules Table */}
        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full min-w-[1000px] border-collapse text-[15px] bg-white">
            <thead>
              <tr className="border-b border-border/40 text-muted-foreground bg-[#F4F1EA]/20">
                <th className="w-12 py-3 px-4 text-center"><input type="checkbox" className="rounded border-border" /></th>
                <th className="py-3 px-4 text-left font-semibold uppercase tracking-wider text-[12px] w-[220px]">Rule Name</th>
                <th className="py-3 px-4 text-left font-semibold uppercase tracking-wider text-[12px]">Description</th>
                <th className="py-3 px-4 text-left font-semibold uppercase tracking-wider text-[12px] w-[140px]">Applies To</th>
                <th className="py-3 px-4 text-left font-semibold uppercase tracking-wider text-[12px] w-[150px]">Category</th>
                <th className="py-3 px-4 text-left font-semibold uppercase tracking-wider text-[12px] w-[110px]">Severity</th>
                <th className="py-3 px-4 text-right font-semibold uppercase tracking-wider text-[12px] pr-6 w-[120px]">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/40">
              {filteredRules.map((r) => {
                const severityClass = {
                  Error: "bg-red-50 text-red-600 border border-red-200/50",
                  Warning: "bg-amber-50 text-amber-600 border border-amber-200/50",
                  Info: "bg-sky-50 text-sky-600 border border-sky-200/50",
                }[r.severity];

                return (
                  <tr key={r.id} className={`group transition-colors hover:bg-foreground/[0.01] ${!r.enabled && "opacity-60 bg-foreground/[0.01]"}`}>
                    <td className="py-3.5 px-4 text-center">
                      <input type="checkbox" className="rounded border-border/80" />
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-foreground">{r.name}</div>
                      <div className="text-[12px] font-mono text-muted-foreground mt-0.5">{r.id}</div>
                    </td>
                    <td className="py-3.5 px-4 text-foreground/80 text-[14.5px] leading-relaxed max-w-[380px]">{r.description}</td>
                    <td className="py-3.5 px-4">
                      <span className="rounded-md bg-foreground/5 border border-foreground/10 px-2 py-0.5 text-[13px] font-semibold text-foreground/75">
                        {r.appliesTo}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-foreground/70 font-medium">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                        {r.category}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={`rounded-md px-2 py-0.5 text-[13px] font-semibold ${severityClass}`}>
                        {r.severity}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right pr-6">
                      <div className="flex justify-end gap-1">
                        {/* VIEW */}
                        <button
                          title="View Details"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border/60 bg-white text-foreground/60 hover:text-primary hover:bg-accent/10 transition-colors shadow-2xs"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        {/* TOGGLE ENABLE/DISABLE */}
                        <button
                          title={r.enabled ? "Disable Rule" : "Enable Rule"}
                          onClick={() => toggleRule(r.id)}
                          className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border/60 transition-colors shadow-2xs ${
                            r.enabled 
                              ? "bg-white text-primary hover:bg-primary/10" 
                              : "bg-foreground/5 text-muted-foreground hover:bg-foreground/10"
                          }`}
                        >
                          <Power className="h-4 w-4" />
                        </button>
                        {/* DELETE */}
                        <button
                          title="Delete Rule"
                          onClick={() => deleteRule(r.id)}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border/60 bg-white text-destructive/80 hover:text-destructive hover:bg-destructive/10 transition-colors shadow-2xs"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filteredRules.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-muted-foreground">
                    No rules match your search query.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Footer pagination */}
        <div className="flex items-center justify-between border-t border-border/60 px-4 py-3.5 text-[14px] text-muted-foreground bg-white">
          <span className="font-medium">Showing {filteredRules.length} of {activeRulesList.length} rules</span>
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
