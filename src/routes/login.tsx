import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import {
  ArrowRight,
  Check,
  Database,
  Eye,
  EyeOff,
  Fingerprint,
  Lock,
  ShieldCheck,
  Sparkles,
  User,
  FileText,
  Code2,
  ArrowLeftRight,
  Share2,
  Workflow,
  Layers,
  LineChart,
  Shield,
} from "lucide-react";


export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Sign in — Data Automation Studio" },
      {
        name: "description",
        content:
          "Secure enterprise sign-in to the Data Automation Studio — government-grade data automation, quality and governance.",
      },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Login,
});

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

function Login() {
  const [show, setShow] = useState(false);
  const [caps, setCaps] = useState(false);
  const [loading, setLoading] = useState<"idle" | "loading" | "success">("idle");
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading("loading");
    setTimeout(() => {
      setLoading("success");
      setTimeout(() => navigate({ to: "/dashboard" }), 500);
    }, 900);
  };

  return (
    <div className="relative min-h-dvh overflow-hidden bg-background text-foreground">
      <AmbientBackdrop />

      {/* Decorative circular hub — sits behind content on all breakpoints */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 z-0 -translate-x-1/2 -translate-y-1/2 opacity-30 sm:opacity-40 lg:opacity-60"
      >
        <div className="hidden lg:block">
          <CircularHub />
        </div>
        <div className="lg:hidden">
          <CircularHub compact />
        </div>
      </div>

      {/* Centered container — tighter gutters */}
      <div className="relative z-10 mx-auto flex min-h-dvh w-full max-w-[1720px] flex-col px-5 sm:px-6 md:px-8 lg:px-8 xl:px-10 2xl:px-14">

        {/* Top logo bar */}
        <motion.header
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="flex items-center justify-between gap-4 py-5 sm:py-6 lg:py-7"
        >
          <img
            src="/dge-logo-new.png"
            alt="Department of Government Enablement"
            className="h-8 w-auto shrink-0 object-contain opacity-95 sm:h-10 lg:h-11"
          />
          <img
            src="/sdi-logo.png"
            alt="SDI Abu Dhabi"
            className="h-7 w-auto shrink-0 object-contain opacity-90 sm:h-9 lg:h-10"
          />
        </motion.header>

        {/* Body */}
        <div className="grid flex-1 grid-cols-1 items-center gap-8 py-4 lg:grid-cols-[minmax(0,1fr)_minmax(380px,440px)] lg:gap-10 xl:gap-16">



          {/* -------------------- LEFT / Hero copy -------------------- */}
          <div className="relative order-2 flex flex-col items-center text-center lg:order-1 lg:items-start lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.8 }}
              className="text-[34px] font-bold leading-[1.02] tracking-[-0.02em] text-foreground sm:text-[42px] lg:text-[46px] xl:text-[54px]"
            >
              Data Automation
              <br />
              Studio
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="mt-4 inline-flex w-fit items-center gap-2 rounded-full border border-success/30 bg-success/10 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-success"
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success/70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-success" />
              </span>
              Live Enterprise Data Platform
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="mt-5 text-[24px] font-bold leading-[1.1] tracking-[-0.02em] sm:text-[28px] lg:text-[30px] xl:text-[36px]"
            >
              <span className="text-[#B88A2A]">Automate,</span>{" "}
              <span className="text-[#A67922]">Monitor,</span>{" "}
              <span className="text-[#C5A059]">and Govern</span>
              <br />
              <span className="text-foreground">Enterprise Data Workflows</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="mt-5 max-w-[500px] text-[14px] leading-[1.75] text-muted-foreground sm:text-[15px]"
            >
              A secure command center for government-grade data workflows —
              orchestrating validation, transformation, metadata and quality
              across every layer of the pipeline.
            </motion.p>

            {/* Bottom feature strip */}
            <div className="mt-8 grid w-full max-w-[540px] grid-cols-3 gap-x-3 gap-y-5 sm:grid-cols-5 sm:gap-x-[clamp(16px,4vw,60px)] lg:mt-10">
              {FEATURES.map((f, i) => (
                <motion.div
                  key={f.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.35 + i * 0.06 }}
                  className="flex flex-col items-center gap-2 text-center lg:items-start lg:text-left"
                >
                  <div className="grid h-10 w-10 place-items-center rounded-xl border border-primary/20 bg-primary/5 text-primary">
                    <f.Icon className="h-5 w-5" />
                  </div>
                  <div className="text-[13px] font-semibold text-foreground">{f.label}</div>
                  <div className="text-[11px] text-muted-foreground">{f.desc}</div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* -------------------- RIGHT / Auth card -------------------- */}
          <div className="relative order-3 flex items-center justify-center lg:order-2 lg:justify-end">

            <motion.form
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              onSubmit={handleSubmit}
              className="relative w-full max-w-[460px]"
            >
              {/* Card */}
              <div className="glass-strong relative overflow-hidden rounded-[24px] px-6 py-8 shadow-[var(--shadow-elevated)] sm:rounded-[28px] sm:px-8 sm:py-10">
                <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-primary/[0.08] to-transparent" />
                <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-primary/20 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-16 -left-16 h-40 w-40 rounded-full bg-primary/5 blur-3xl" />

                <div className="relative">
                  {/* Header */}
                  <div className="flex items-center gap-3.5">
                    <AnimatedShield />
                    <div>
                      <div className="text-[17px] font-semibold tracking-tight text-foreground">
                        Secure Workspace
                      </div>
                      <div className="mt-0.5 text-[12.5px] text-muted-foreground">
                        Access your enterprise automation platform
                      </div>
                    </div>
                  </div>

                  {/* Inputs */}
                  <div className="mt-8 space-y-4">
                    <FloatingField
                      label="Username"
                      icon={<User className="h-4 w-4" />}
                      defaultValue="DAPortalAdmin"
                      autoComplete="username"
                    />
                    <FloatingField
                      label="Password"
                      icon={<Lock className="h-4 w-4" />}
                      type={show ? "text" : "password"}
                      defaultValue="EnterpriseSecure2026"
                      autoComplete="current-password"
                      onKeyUp={(e) =>
                        setCaps(e.getModifierState && e.getModifierState("CapsLock"))
                      }
                      trailing={
                        <button
                          type="button"
                          aria-label={show ? "Hide password" : "Show password"}
                          onClick={() => setShow((s) => !s)}
                          className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground"
                        >
                          {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      }
                    />

                    {caps && (
                      <motion.div
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center gap-2 rounded-lg border border-warning/25 bg-warning/10 px-3 py-2 text-[11.5px] text-warning"
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                        Caps Lock is on
                      </motion.div>
                    )}

                    <div className="flex items-center justify-between pt-1 text-[12.5px]">
                      <label className="flex cursor-pointer items-center gap-2 text-muted-foreground hover:text-foreground">
                        <input
                          type="checkbox"
                          className="h-3.5 w-3.5 rounded border-white/20 bg-white/5 accent-primary"
                        />
                        Remember me
                      </label>
                      <a
                        href="#"
                        className="font-medium text-accent transition-colors hover:text-foreground"
                      >
                        Forgot password?
                      </a>
                    </div>

                    {/* CTA */}
                    <motion.button
                      type="submit"
                      disabled={loading !== "idle"}
                      whileHover={loading === "idle" ? { y: -1 } : undefined}
                      whileTap={loading === "idle" ? { y: 0, scale: 0.99 } : undefined}
                      className="group relative mt-4 inline-flex h-[54px] w-full items-center justify-center gap-2.5 overflow-hidden rounded-full bg-primary text-[15px] font-semibold tracking-tight text-primary-foreground shadow-[0_12px_40px_-12px_rgba(184,138,42,0.25)] transition-all disabled:opacity-95"
                    >
                      <span className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-b from-white/20 via-transparent to-transparent" />
                      <span className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-white/20" />
                      <span className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/35 to-transparent" />
                      <span className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                      {loading === "idle" && (
                        <>
                          Sign In to Workspace
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                        </>
                      )}
                      {loading === "loading" && (
                        <>
                          <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                          Signing In...
                        </>
                      )}
                      {loading === "success" && (
                        <motion.span
                          initial={{ scale: 0.6, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          className="flex items-center gap-2"
                        >
                          <Check className="h-4 w-4" />
                          Welcome back
                        </motion.span>
                      )}
                    </motion.button>
                  </div>
                </div>
              </div>

              {/* Under card meta */}
              <div className="mt-5 flex items-center justify-between px-2 text-[11.5px] text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <Fingerprint className="h-3.5 w-3.5 text-success" />
                  End-to-end encrypted session
                </span>
                <Link to="/" className="hover:text-foreground">
                  Need help?
                </Link>
              </div>
            </motion.form>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Feature strip                                                       */
/* ------------------------------------------------------------------ */

const FEATURES = [
  { label: "Orchestrate", desc: "Automate workflows", Icon: Share2 },
  { label: "Govern", desc: "Enforce policies", Icon: Shield },
  { label: "Validate", desc: "Ensure accuracy", Icon: Layers },
  { label: "Transform", desc: "Standardize data", Icon: ArrowLeftRight },
  { label: "Monitor", desc: "Track performance", Icon: LineChart },
];

/* ------------------------------------------------------------------ */
/* Circular hub visualization                                          */
/* ------------------------------------------------------------------ */

const HUB_NODES = [
  { Icon: Database, angle: -90 },
  { Icon: FileText, angle: -30 },
  { Icon: Code2, angle: 30 },
  { Icon: Workflow, angle: 90 },
  { Icon: ArrowLeftRight, angle: 150 },
  { Icon: Shield, angle: 210 },
];

function CircularHub({ compact = false }: { compact?: boolean }) {
  const size = compact ? 320 : 420;
  const radius = compact ? 120 : 160;
  const center = size / 2;

  return (
    <div
      className="relative pointer-events-auto"
      style={{ width: size, height: size }}
      aria-hidden
    >
      {/* Concentric mesh rings */}
      <svg className="absolute inset-0" viewBox={`0 0 ${size} ${size}`}>
        <defs>
          <radialGradient id="hub-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.2" />
            <stop offset="60%" stopColor="var(--primary)" stopOpacity="0.02" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>
        <circle cx={center} cy={center} r={radius * 1.35} fill="url(#hub-glow)" />
        {[0.5, 0.75, 1, 1.25].map((k, i) => (
          <motion.circle
            key={i}
            cx={center}
            cy={center}
            r={radius * k}
            fill="none"
            stroke="var(--primary)"
            strokeOpacity={0.25}
            strokeDasharray="4 6"
            animate={{ strokeDashoffset: [0, -40] }}
            transition={{ repeat: Infinity, duration: 10 + i * 5, ease: "linear" }}
          />
        ))}
        {/* Spokes */}
        {HUB_NODES.map((n, i) => {
          const rad = (n.angle * Math.PI) / 180;
          const x = center + Math.cos(rad) * radius;
          const y = center + Math.sin(rad) * radius;
          return (
            <motion.line
              key={i}
              x1={center}
              y1={center}
              x2={x}
              y2={y}
              stroke="var(--primary)"
              strokeOpacity={0.3}
              strokeDasharray="4 4"
              animate={{ strokeDashoffset: [0, -32] }}
              transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
            />
          );
        })}
      </svg>

      {/* Center pulse */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{ width: 20, height: 20 }}
      >
        <motion.span
          animate={{ scale: [1, 2, 1], opacity: [0.5, 0, 0.5] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeOut" }}
          className="absolute inset-0 rounded-full bg-primary/30"
        />
        <span className="absolute inset-[6px] rounded-full bg-primary shadow-[0_0_12px_rgba(184,138,42,0.3)]" />
      </div>

      {/* Nodes */}
      {HUB_NODES.map((n, i) => {
        const rad = (n.angle * Math.PI) / 180;
        const x = center + Math.cos(rad) * radius;
        const y = center + Math.sin(rad) * radius;
        return (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 + i * 0.08 }}
            className="absolute grid place-items-center rounded-full border border-primary/20 bg-card text-primary"
            style={{
              left: x,
              top: y,
              width: compact ? 44 : 54,
              height: compact ? 44 : 54,
              transform: "translate(-50%, -50%)",
              boxShadow: "0 4px 12px -2px rgba(184, 138, 42, 0.06), 0 0 16px -4px rgba(184, 138, 42, 0.08)",
            }}
          >
            <n.Icon className={compact ? "h-4 w-4" : "h-5 w-5"} />
          </motion.div>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Animated shield                                                     */
/* ------------------------------------------------------------------ */

function AnimatedShield() {
  return (
    <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--gradient-primary)] shadow-[0_14px_36px_-12px_var(--primary)]">
      <motion.div
        animate={{ scale: [1, 1.08, 1], opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0 rounded-2xl bg-accent blur-md"
      />
      <ShieldCheck className="relative h-5 w-5 text-primary-foreground" />
      <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/20" />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Ambient backdrop — subtle mesh + orbs, using project tokens        */
/* ------------------------------------------------------------------ */

function AmbientBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Base wash */}
      <div className="absolute inset-0 bg-[var(--gradient-hero)]" />

      {/* Mesh grid */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(var(--muted-foreground) 1px, transparent 1px), linear-gradient(90deg, var(--muted-foreground) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse at 50% 50%, black 30%, transparent 80%)",
        }}
      />

      {/* Ambient orbs */}
      <motion.div
        animate={{ opacity: [0.5, 0.8, 0.5], x: [0, 12, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-[6%] top-[14%] h-[420px] w-[420px] rounded-full bg-primary/15 blur-[130px]"
      />
      <motion.div
        animate={{ opacity: [0.45, 0.75, 0.45], y: [0, -14, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[8%] top-[20%] h-[440px] w-[440px] rounded-full bg-primary/5 blur-[140px]"
      />
      <motion.div
        animate={{ opacity: [0.4, 0.7, 0.4], x: [0, -10, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[-10%] left-[30%] h-[500px] w-[500px] rounded-full bg-primary/4 blur-[150px]"
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Inputs                                                              */
/* ------------------------------------------------------------------ */

function FloatingField({
  label,
  icon,
  type = "text",
  defaultValue,
  trailing,
  autoComplete,
  onKeyUp,
}: {
  label: string;
  icon: React.ReactNode;
  type?: string;
  defaultValue?: string;
  trailing?: React.ReactNode;
  autoComplete?: string;
  onKeyUp?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
}) {
  const [focused, setFocused] = useState(false);
  const [value, setValue] = useState(defaultValue ?? "");

  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground/80">
        {label}
      </label>
      <div
        className={`group relative flex h-[54px] items-center gap-3 overflow-hidden rounded-full border px-5 pl-5 transition-all duration-300 ${
          focused
            ? "border-primary/60 bg-white/[0.07]"
            : "border-white/[0.10] bg-white/[0.04] hover:border-white/[0.18]"
        }`}
        style={{
          boxShadow:
            "inset 0 1px 0 rgba(255,255,255,0.10), inset 0 -1px 0 rgba(255,255,255,0.02), 0 8px 24px -12px rgba(0,0,0,0.6)",
          backgroundImage:
            "linear-gradient(180deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.01) 45%, rgba(255,255,255,0.00) 100%)",
        }}
      >
        <span
          className={`relative transition-colors ${focused ? "text-accent" : "text-muted-foreground"}`}
        >
          {icon}
        </span>
        <div className="relative flex-1">
          <input
            type={type}
            value={value}
            autoComplete={autoComplete}
            onChange={(e) => setValue(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            onKeyUp={onKeyUp}
            className="peer relative h-full w-full bg-transparent py-0 text-[14px] text-foreground outline-none placeholder:text-muted-foreground/40"
          />
        </div>
        <span className="relative">{trailing}</span>
      </div>
    </div>
  );
}
