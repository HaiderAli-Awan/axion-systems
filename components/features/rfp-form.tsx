"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { rfpServices, rfpBudgets, rfpTimelines } from "@/lib/data";
import { Button } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

type FormState = {
  company: string;
  name: string;
  email: string;
  phone: string;
  services: string[];
  budget: string;
  timeline: string;
  details: string;
  fileName: string;
};

const empty: FormState = {
  company: "",
  name: "",
  email: "",
  phone: "",
  services: [],
  budget: "",
  timeline: "",
  details: "",
  fileName: "",
};

const steps = ["Company", "Scope", "RFP Details", "Review"];

function Field({
  label,
  children,
  error,
}: {
  label: string;
  children: React.ReactNode;
  error?: string;
}) {
  return (
    <label className="block">
      <span className="mb-2 block font-mono text-[11px] uppercase tracking-wider text-slate-400">
        {label}
      </span>
      {children}
      {error ? (
        <span className="mt-1.5 block text-xs text-red-400">{error}</span>
      ) : null}
    </label>
  );
}

const inputCls =
  "w-full rounded-xl border border-white/10 bg-ink-900/60 px-4 py-3 text-sm text-white placeholder:text-slate-600 transition-colors focus:border-accent-500/60 focus:outline-none focus:ring-2 focus:ring-accent-500/20";

export function RFPForm() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<FormState>(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const set = (k: keyof FormState, v: string | string[]) =>
    setData((d) => ({ ...d, [k]: v }));

  const toggleService = (s: string) =>
    setData((d) => ({
      ...d,
      services: d.services.includes(s)
        ? d.services.filter((x) => x !== s)
        : [...d.services, s],
    }));

  const validate = (s: number) => {
    const e: Record<string, string> = {};
    if (s === 0) {
      if (!data.company.trim()) e.company = "Company name is required.";
      if (!data.name.trim()) e.name = "Your name is required.";
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email))
        e.email = "Enter a valid work email.";
    }
    if (s === 1) {
      if (data.services.length === 0)
        e.services = "Select at least one service.";
      if (!data.budget) e.budget = "Select a budget range.";
      if (!data.timeline) e.timeline = "Select a timeline.";
    }
    if (s === 2) {
      if (data.details.trim().length < 20)
        e.details = "Please describe your project (min 20 characters).";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => {
    if (validate(step)) setStep((s) => Math.min(s + 1, steps.length - 1));
  };
  const back = () => setStep((s) => Math.max(s - 1, 0));
  const submit = () => setSubmitted(true);

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border border-signal-500/30 bg-signal-500/[0.06] p-10 text-center"
      >
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-signal-500/15 text-signal-400">
          <Icon name="CheckCircle2" className="h-8 w-8" />
        </span>
        <h3 className="mt-6 text-2xl font-semibold text-white">
          Proposal request received
        </h3>
        <p className="mx-auto mt-3 max-w-md text-slate-400">
          Thank you, {data.name.split(" ")[0] || "there"}. A named engineering
          lead from {data.company || "our team"} will reach out within two
          business days. A confirmation has been queued to {data.email}.
        </p>
        <div className="mx-auto mt-7 max-w-sm rounded-xl border border-white/10 bg-ink-900/60 p-4 text-left font-mono text-[12px] text-slate-400">
          <p>ref: AX-{Math.random().toString(36).slice(2, 8).toUpperCase()}</p>
          <p className="mt-1">services: {data.services.length} selected</p>
          <p className="mt-1">budget: {data.budget}</p>
        </div>
        <Button
          className="mt-7"
          variant="secondary"
          onClick={() => {
            setData(empty);
            setStep(0);
            setSubmitted(false);
          }}
        >
          Submit another request
        </Button>
      </motion.div>
    );
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-ink-850/60 p-6 md:p-8">
      {/* Progress */}
      <div className="flex items-center gap-2">
        {steps.map((label, i) => (
          <div key={label} className="flex flex-1 items-center gap-2">
            <div className="flex items-center gap-2">
              <span
                className={cn(
                  "flex h-8 w-8 flex-none items-center justify-center rounded-full border font-mono text-[12px] transition-colors",
                  i < step && "border-signal-500 bg-signal-500/20 text-signal-400",
                  i === step && "border-accent-500 bg-accent-500/20 text-accent-200",
                  i > step && "border-white/10 text-slate-500"
                )}
              >
                {i < step ? <Icon name="Check" className="h-4 w-4" /> : i + 1}
              </span>
              <span
                className={cn(
                  "hidden text-sm font-medium md:block",
                  i === step ? "text-white" : "text-slate-500"
                )}
              >
                {label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <span
                className={cn(
                  "h-px flex-1",
                  i < step ? "bg-signal-500/50" : "bg-white/10"
                )}
              />
            )}
          </div>
        ))}
      </div>

      <div className="mt-8 min-h-[320px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -18 }}
            transition={{ duration: 0.25 }}
          >
            {step === 0 && (
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Company" error={errors.company}>
                  <input
                    className={inputCls}
                    placeholder="Acme Corporation"
                    value={data.company}
                    onChange={(e) => set("company", e.target.value)}
                  />
                </Field>
                <Field label="Your name" error={errors.name}>
                  <input
                    className={inputCls}
                    placeholder="Jordan Reyes"
                    value={data.name}
                    onChange={(e) => set("name", e.target.value)}
                  />
                </Field>
                <Field label="Work email" error={errors.email}>
                  <input
                    type="email"
                    className={inputCls}
                    placeholder="jordan@acme.com"
                    value={data.email}
                    onChange={(e) => set("email", e.target.value)}
                  />
                </Field>
                <Field label="Phone (optional)">
                  <input
                    className={inputCls}
                    placeholder="+1 (555) 000-0000"
                    value={data.phone}
                    onChange={(e) => set("phone", e.target.value)}
                  />
                </Field>
              </div>
            )}

            {step === 1 && (
              <div className="space-y-6">
                <Field label="Services required" error={errors.services}>
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {rfpServices.map((s) => {
                      const on = data.services.includes(s);
                      return (
                        <button
                          key={s}
                          type="button"
                          onClick={() => toggleService(s)}
                          className={cn(
                            "flex items-center justify-between rounded-xl border px-4 py-3 text-left text-sm transition-colors",
                            on
                              ? "border-accent-500/60 bg-accent-500/10 text-white"
                              : "border-white/10 text-slate-300 hover:border-white/25"
                          )}
                        >
                          {s}
                          <span
                            className={cn(
                              "flex h-5 w-5 items-center justify-center rounded-md border",
                              on
                                ? "border-accent-400 bg-accent-500 text-white"
                                : "border-white/20"
                            )}
                          >
                            {on && <Icon name="Check" className="h-3.5 w-3.5" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </Field>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Budget range" error={errors.budget}>
                    <select
                      className={inputCls}
                      value={data.budget}
                      onChange={(e) => set("budget", e.target.value)}
                    >
                      <option value="">Select range…</option>
                      {rfpBudgets.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Timeline" error={errors.timeline}>
                    <select
                      className={inputCls}
                      value={data.timeline}
                      onChange={(e) => set("timeline", e.target.value)}
                    >
                      <option value="">Select timeline…</option>
                      {rfpTimelines.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </Field>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <Field label="Project description" error={errors.details}>
                  <textarea
                    rows={6}
                    className={cn(inputCls, "resize-none")}
                    placeholder="Describe your environment, constraints, compliance requirements, and what success looks like…"
                    value={data.details}
                    onChange={(e) => set("details", e.target.value)}
                  />
                </Field>
                <Field label="Attach RFP document (optional)">
                  <label className="flex cursor-pointer items-center justify-center gap-3 rounded-xl border border-dashed border-white/15 bg-ink-900/40 px-4 py-8 text-center transition-colors hover:border-accent-500/40">
                    <input
                      type="file"
                      className="hidden"
                      onChange={(e) =>
                        set("fileName", e.target.files?.[0]?.name ?? "")
                      }
                    />
                    <Icon name="Upload" className="h-5 w-5 text-accent-300" />
                    <span className="text-sm text-slate-400">
                      {data.fileName ? (
                        <span className="text-white">{data.fileName}</span>
                      ) : (
                        "Drop a PDF or DOCX, or click to browse (simulated)"
                      )}
                    </span>
                  </label>
                </Field>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-white">
                  Review your request
                </h3>
                <dl className="divide-y divide-white/10 overflow-hidden rounded-xl border border-white/10">
                  {[
                    ["Company", data.company],
                    ["Contact", `${data.name} · ${data.email}`],
                    ["Services", data.services.join(", ") || "—"],
                    ["Budget", data.budget],
                    ["Timeline", data.timeline],
                    ["Attachment", data.fileName || "None"],
                  ].map(([k, v]) => (
                    <div
                      key={k}
                      className="flex flex-col gap-1 bg-ink-900/40 p-4 sm:flex-row sm:justify-between"
                    >
                      <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                        {k}
                      </dt>
                      <dd className="text-sm text-slate-200 sm:max-w-md sm:text-right">
                        {v}
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="text-xs text-slate-500">
                  By submitting, you agree to be contacted about your request.
                  An NDA can be put in place before any details are shared.
                </p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-6">
        <Button
          variant="ghost"
          onClick={back}
          className={cn(step === 0 && "pointer-events-none opacity-0")}
        >
          Back
        </Button>
        {step < steps.length - 1 ? (
          <Button onClick={next} icon="ArrowRight">
            Continue
          </Button>
        ) : (
          <Button onClick={submit} icon="CheckCircle2">
            Submit proposal request
          </Button>
        )}
      </div>
    </div>
  );
}
