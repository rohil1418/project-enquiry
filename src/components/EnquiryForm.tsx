"use client";

import { useState } from "react";
import {
  budgets, emptyEnquiry, Enquiry, projectTypes,
  services, steps, timelines,
} from "@/lib/enquiry";
import { stepSchemas } from "@/lib/validation";

const input = "w-full rounded-lg border border-gray-400 bg-transparent p-3";

type OptionsProps = {
  title: string;
  items: readonly string[];
  value: string;
  onSelect: (item: string) => void;
};

function Options({ title, items, value, onSelect }: OptionsProps) {
  return (
    <div className="space-y-2">
      <p className="font-medium">{title}</p>
      <div className="grid gap-2 sm:grid-cols-2">
        {items.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={value === item}
            onClick={() => onSelect(item)}
            className={`rounded-lg border p-3 text-left ${
              value === item ? "border-blue-600 bg-blue-600 text-white" : "border-gray-400"
            }`}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function EnquiryForm() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<Enquiry>(emptyEnquiry);
  const [error, setError] = useState("");

const next = () => {
  if (step === steps.length - 1) return;
  const result = stepSchemas[step].safeParse(data);
  if (!result.success) {
    setError(result.error.issues[0].message);
    return;
  }
  setError("");
  setStep(step + 1);
};

const back = () => {
  setError("");
  setStep(step - 1);
};

  const update = (key: keyof Enquiry, value: string) =>
    setData((prev) => ({ ...prev, [key]: value }));

  return (
    <div className="mx-auto w-full max-w-xl space-y-6 p-6">
      <div>
        <p className="text-sm">Step {step + 1} of {steps.length}: {steps[step]}</p>
        <div className="mt-2 h-2 rounded bg-gray-300">
          <div
            className="h-2 rounded bg-blue-600 transition-all"
            style={{ width: `${((step + 1) / steps.length) * 100}%` }}
          />
        </div>
      </div>

      {step === 0 && (
        <Options title="Which service do you need?" items={services}
          value={data.service} onSelect={(v) => update("service", v)} />
      )}

      {step === 1 && (
        <div className="space-y-4">
          <Options title="Project type" items={projectTypes}
            value={data.projectType} onSelect={(v) => update("projectType", v)} />
          <textarea className={input} rows={4} placeholder="Describe your project"
            value={data.description} onChange={(e) => update("description", e.target.value)} />
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <Options title="Budget" items={budgets}
            value={data.budget} onSelect={(v) => update("budget", v)} />
          <Options title="Timeline" items={timelines}
            value={data.timeline} onSelect={(v) => update("timeline", v)} />
        </div>
      )}

      {step === 3 && (
        <div className="space-y-3">
          <input className={input} placeholder="Full name"
            value={data.name} onChange={(e) => update("name", e.target.value)} />
          <input className={input} type="email" placeholder="Email address"
            value={data.email} onChange={(e) => update("email", e.target.value)} />
          <input className={input} placeholder="Company (optional)"
            value={data.company} onChange={(e) => update("company", e.target.value)} />
        </div>
      )}

      {step === 4 && (
        <dl className="space-y-2">
          {Object.entries(data).map(([key, value]) => (
            <div key={key} className="border-b border-gray-300 pb-2">
              <dt className="text-sm capitalize">{key.replace("projectType", "project type")}</dt>
              <dd className="break-words font-medium">{value || "-"}</dd>
            </div>
          ))}
        </dl>
      )}

      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
      <div className="flex justify-between">
        <button type="button" disabled={step === 0} onClick={back}
          className="rounded-lg border border-gray-400 px-5 py-2 disabled:opacity-40">
          Back
        </button>
        <button type="button" onClick={next}
          className="rounded-lg bg-blue-600 px-5 py-2 text-white">
          {step === steps.length - 1 ? "Submit" : "Next"}
        </button>
      </div>
    </div>
  );
}