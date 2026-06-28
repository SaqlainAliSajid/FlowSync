import { useState } from "react";
import { Link } from "react-router-dom";
 
// ─── VALIDATORS ───────────────────────────────────────────────────────────────
 
const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const slugify = (v) => v.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
 
// ─── PROGRESS INDICATOR ───────────────────────────────────────────────────────
 
const STEPS = ["Account", "Workspace", "Team", "Preferences"];
 
function ProgressIndicator({ current }) {
  return (
    <div className="mb-10">
      <div className="flex items-center justify-between relative mb-3">
        {/* connecting lines */}
        <div className="absolute left-0 right-0 top-4 h-0.5 bg-slate-200 dark:bg-slate-700 z-0" />
        <div
          className="absolute left-0 top-4 h-0.5 bg-violet-500 z-0 transition-all duration-500"
          style={{ width: `${((current - 1) / (STEPS.length - 1)) * 100}%` }}
        />
        {STEPS.map((label, i) => {
          const step = i + 1;
          const done = step < current;
          const active = step === current;
          return (
            <div key={label} className="relative z-10 flex flex-col items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold text-sm transition-all duration-300 ${
                  done
                    ? "bg-violet-600 text-white"
                    : active
                    ? "bg-white dark:bg-slate-900 border-2 border-violet-600 text-violet-600"
                    : "bg-white dark:bg-slate-900 border-2 border-slate-300 dark:border-slate-600 text-slate-400"
                }`}
              >
                {done ? (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  step
                )}
              </div>
              <span className={`mt-2 text-xs font-medium ${active ? "text-violet-600 dark:text-violet-400" : "text-slate-400 dark:text-slate-500"}`}>
                {label}
              </span>
            </div>
          );
        })}
      </div>
      {/* Progress bar */}
      <div className="h-1 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden mt-2">
        <div
          className="h-full bg-violet-500 rounded-full transition-all duration-500"
          style={{ width: `${((current - 1) / STEPS.length) * 100}%` }}
        />
      </div>
    </div>
  );
}
 
// ─── FIELD WRAPPER ────────────────────────────────────────────────────────────
 
function Field({ label, error, children }) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">{label}</label>
      {children}
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}
 
const inputCls = (hasErr) =>
  `w-full px-4 py-2.5 rounded-lg border ${
    hasErr
      ? "border-red-400 focus:ring-red-400"
      : "border-slate-200 dark:border-slate-600 focus:ring-violet-500"
  } bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 transition-colors`;
 
// ─── STEP 1 ──────────────────────────────────────────────────────────────────
 
function Step1({ data, onChange, errors }) {
  const [showPwd, setShowPwd] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
 
  return (
    <div className="space-y-5">
      <Field label="Full Name" error={errors.name}>
        <input type="text" name="name" value={data.name} onChange={onChange} placeholder="Saqlain Ali" className={inputCls(!!errors.name)} />
      </Field>
      <Field label="Work Email" error={errors.email}>
        <input type="email" name="email" value={data.email} onChange={onChange} placeholder="Teyzix@company.com" className={inputCls(!!errors.email)} />
      </Field>
      <Field label="Password" error={errors.password}>
        <div className="relative">
          <input type={showPwd ? "text" : "password"} name="password" value={data.password} onChange={onChange} placeholder="Min. 8 characters" className={inputCls(!!errors.password)} />
          <button type="button" onClick={() => setShowPwd(!showPwd)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
            {showPwd ? <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" /></svg> : <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>}
          </button>
        </div>
      </Field>
      <Field label="Confirm Password" error={errors.confirm}>
        <div className="relative">
          <input type={showConfirm ? "text" : "password"} name="confirm" value={data.confirm} onChange={onChange} placeholder="Repeat your password" className={inputCls(!!errors.confirm)} />
          <button type="button" onClick={() => setShowConfirm(!showConfirm)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
            {showConfirm ? <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" /></svg> : <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>}
          </button>
        </div>
      </Field>
    </div>
  );
}
 
// ─── STEP 2 ──────────────────────────────────────────────────────────────────
 
function Step2({ data, onChange, errors }) {
  const handleWorkspaceName = (e) => {
    onChange(e);
    // auto-slug only if slug wasn't manually edited
    const synth = { target: { name: "slug", value: slugify(e.target.value) } };
    onChange(synth);
  };
 
  return (
    <div className="space-y-5">
      <Field label="Workspace Name" error={errors.workspace}>
        <input type="text" name="workspace" value={data.workspace} onChange={handleWorkspaceName} placeholder="Acme Corp" className={inputCls(!!errors.workspace)} />
      </Field>
      <Field label="Industry" error={errors.industry}>
        <select name="industry" value={data.industry} onChange={onChange} className={inputCls(!!errors.industry)}>
          <option value="">Select an industry</option>
          {["Tech", "Design", "Marketing", "Finance", "Other"].map((o) => <option key={o} value={o.toLowerCase()}>{o}</option>)}
        </select>
      </Field>
      <Field label="Team Size" error={errors.size}>
        <select name="size" value={data.size} onChange={onChange} className={inputCls(!!errors.size)}>
          <option value="">Select team size</option>
          {["1–10", "11–50", "51–200", "200+"].map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      </Field>
      <Field label="Workspace URL" error={errors.slug}>
        <div className="flex rounded-lg border border-slate-200 dark:border-slate-600 overflow-hidden focus-within:ring-2 focus-within:ring-violet-500">
          <span className="px-3 py-2.5 bg-slate-50 dark:bg-slate-700 text-slate-500 dark:text-slate-400 text-sm border-r border-slate-200 dark:border-slate-600 whitespace-nowrap">flowsync.app/</span>
          <input type="text" name="slug" value={data.slug} onChange={onChange} placeholder="acme-corp" className="flex-1 px-3 py-2.5 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none" />
        </div>
        <p className="mt-1 text-xs text-slate-400">Live preview: <span className="text-violet-600 dark:text-violet-400">flowsync.app/{data.slug || "your-workspace"}</span></p>
      </Field>
    </div>
  );
}
 
// ─── STEP 3 ──────────────────────────────────────────────────────────────────
 
const ROLES = ["Admin", "Member", "Viewer"];
 
function Step3({ data, onChange }) {
  const emails = data.invites || [{ email: "", role: "Member" }];
 
  const update = (idx, field, value) => {
    const next = emails.map((inv, i) => i === idx ? { ...inv, [field]: value } : inv);
    onChange({ target: { name: "invites", value: next } });
  };
 
  const addRow = () => {
    if (emails.length < 3) onChange({ target: { name: "invites", value: [...emails, { email: "", role: "Member" }] } });
  };
 
  const removeRow = (idx) => {
    onChange({ target: { name: "invites", value: emails.filter((_, i) => i !== idx) } });
  };
 
  return (
    <div>
      <p className="text-sm text-slate-500 dark:text-slate-400 mb-5">Add up to 3 teammates. They'll receive an invite email.</p>
      <div className="space-y-3">
        {emails.map((inv, idx) => (
          <div key={idx} className="flex gap-2 items-start">
            <input
              type="email"
              value={inv.email}
              onChange={(e) => update(idx, "email", e.target.value)}
              placeholder={`teammate@company.com`}
              className="flex-1 px-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm"
            />
            <select
              value={inv.role}
              onChange={(e) => update(idx, "role", e.target.value)}
              className="px-3 py-2.5 rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
            >
              {ROLES.map((r) => <option key={r}>{r}</option>)}
            </select>
            {emails.length > 1 && (
              <button onClick={() => removeRow(idx)} className="p-2.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            )}
          </div>
        ))}
      </div>
      {emails.length < 3 && (
        <button onClick={addRow} className="mt-3 text-sm text-violet-600 dark:text-violet-400 hover:underline flex items-center gap-1">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
          Add another
        </button>
      )}
    </div>
  );
}
 
// ─── STEP 4 ──────────────────────────────────────────────────────────────────
 
const ROLES_CARDS = [
  { id: "developer", label: "Developer", icon: "💻" },
  { id: "designer", label: "Designer", icon: "🎨" },
  { id: "manager", label: "Manager", icon: "📋" },
];
 
const GOALS = [
  { id: "tasks", label: "Track tasks" },
  { id: "collaborate", label: "Collaborate with my team" },
  { id: "manage", label: "Manage projects end-to-end" },
  { id: "report", label: "Report on progress" },
];
 
function Step4({ data, onChange }) {
  const toggle = (field, value) => {
    const current = data[field] || [];
    const next = current.includes(value) ? current.filter((v) => v !== value) : [...current, value];
    onChange({ target: { name: field, value: next } });
  };
 
  const setOne = (field, value) => onChange({ target: { name: field, value } });
 
  return (
    <div className="space-y-7">
      {/* Role */}
      <div>
        <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">What best describes you?</p>
        <div className="grid grid-cols-3 gap-3">
          {ROLES_CARDS.map((r) => (
            <button
              key={r.id}
              onClick={() => setOne("role", r.id)}
              className={`flex flex-col items-center gap-2 py-4 rounded-xl border-2 text-sm font-medium transition-all ${
                data.role === r.id
                  ? "border-violet-600 bg-violet-50 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300"
                  : "border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300 hover:border-violet-300"
              }`}
            >
              <span className="text-2xl">{r.icon}</span>
              {r.label}
            </button>
          ))}
        </div>
      </div>
 
      {/* Goals */}
      <div>
        <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">What do you want to achieve?</p>
        <div className="space-y-2">
          {GOALS.map((g) => {
            const checked = (data.goals || []).includes(g.id);
            return (
              <label key={g.id} className={`flex items-center gap-3 p-3 rounded-xl border-2 cursor-pointer transition-all ${checked ? "border-violet-600 bg-violet-50 dark:bg-violet-900/20" : "border-slate-200 dark:border-slate-700 hover:border-violet-300"}`}>
                <input type="checkbox" checked={checked} onChange={() => toggle("goals", g.id)} className="accent-violet-600 w-4 h-4" />
                <span className="text-sm text-slate-700 dark:text-slate-200">{g.label}</span>
              </label>
            );
          })}
        </div>
      </div>
 
      {/* Theme */}
      <div>
        <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">Theme preference</p>
        <div className="grid grid-cols-2 gap-3">
          {["Light", "Dark"].map((t) => (
            <button key={t} onClick={() => setOne("theme", t.toLowerCase())} className={`flex items-center gap-2 px-4 py-3 rounded-xl border-2 text-sm font-medium transition-all ${data.theme === t.toLowerCase() ? "border-violet-600 bg-violet-50 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300" : "border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300 hover:border-violet-300"}`}>
              <span>{t === "Light" ? "☀️" : "🌙"}</span> {t}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
 
// ─── SUCCESS ─────────────────────────────────────────────────────────────────
 
function SuccessScreen({ name }) {
  return (
    <div className="flex flex-col items-center text-center py-6">
      {/* Animated checkmark */}
      <svg className="w-24 h-24 mb-6" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="46" fill="none" stroke="#7c3aed" strokeWidth="6" strokeDasharray="289" strokeDashoffset="289" style={{ animation: "draw-circle 0.6s ease forwards" }} />
        <polyline points="28,50 44,66 72,34" fill="none" stroke="#7c3aed" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="70" strokeDashoffset="70" style={{ animation: "draw-check 0.4s ease 0.5s forwards" }} />
        <style>{`@keyframes draw-circle{to{stroke-dashoffset:0}}@keyframes draw-check{to{stroke-dashoffset:0}}`}</style>
      </svg>
 
      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
        You're all set, {name ? name.split(" ")[0] : "there"}! 🎉
      </h2>
      <p className="text-slate-500 dark:text-slate-400 mb-8 max-w-sm">Your workspace is ready. Here's what you can do next.</p>
 
      {/* Quick-start cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full mb-8">
        {[
          { icon: "📁", label: "Create your first project" },
          { icon: "👥", label: "Invite your team" },
          { icon: "🗂", label: "Explore templates" },
        ].map((c) => (
          <div key={c.label} className="flex flex-col items-center gap-2 p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 hover:border-violet-300 transition-colors cursor-pointer">
            <span className="text-2xl">{c.icon}</span>
            <span className="text-sm font-medium text-slate-700 dark:text-slate-200 text-center">{c.label}</span>
          </div>
        ))}
      </div>
 
      <Link to="/dashboard" className="px-8 py-3 rounded-xl font-semibold text-white bg-violet-600 hover:bg-violet-700 shadow-lg shadow-violet-200 dark:shadow-violet-900/30 transition-all duration-200">
        Go to Dashboard →
      </Link>
    </div>
  );
}
 
// ─── PAGE ─────────────────────────────────────────────────────────────────────
 
const STEP_TITLES = ["Create your account", "Set up your workspace", "Invite your team", "Your preferences"];
const STEP_SUBTITLES = [
  "Start for free. No credit card required.",
  "A few details about how you work.",
  "Bring your team along (optional).",
  "Personalise your FlowSync experience.",
];
 
export default function OnboardingPage() {
  const [step, setStep] = useState(1);
  const [done, setDone] = useState(false);
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState({
    name: "", email: "", password: "", confirm: "",
    workspace: "", industry: "", size: "", slug: "",
    invites: [{ email: "", role: "Member" }],
    role: "", goals: [], theme: "light",
  });
 
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };
 
  const validateStep = () => {
    const e = {};
    if (step === 1) {
      if (!form.name.trim()) e.name = "Full name is required.";
      if (!form.email.trim()) e.email = "Email is required.";
      else if (!isEmail(form.email)) e.email = "Enter a valid email.";
      if (!form.password) e.password = "Password is required.";
      else if (form.password.length < 8) e.password = "At least 8 characters.";
      if (!form.confirm) e.confirm = "Please confirm your password.";
      else if (form.confirm !== form.password) e.confirm = "Passwords don't match.";
    }
    if (step === 2) {
      if (!form.workspace.trim()) e.workspace = "Workspace name is required.";
      if (!form.industry) e.industry = "Please select an industry.";
      if (!form.size) e.size = "Please select your team size.";
      if (!form.slug.trim()) e.slug = "Workspace URL cannot be empty.";
    }
    return e;
  };
 
  const next = () => {
    const e = validateStep();
    if (Object.keys(e).length) { setErrors(e); return; }
    if (step === 4) { setDone(true); return; }
    setErrors({});
    setStep((s) => s + 1);
  };
 
  const back = () => { setErrors({}); setStep((s) => s - 1); };
 
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex flex-col items-center justify-center px-4 py-12">
      {/* Logo */}
      <Link to="/" className="flex items-center gap-2 font-bold text-xl text-slate-900 dark:text-white mb-8">
        <svg className="w-6 h-6 text-violet-600" viewBox="0 0 24 24" fill="currentColor"><path d="M13 2L4.5 13H11L10 22L20.5 10H14L13 2Z" /></svg>
        FlowSync
      </Link>
 
      {/* Card */}
      <div className="w-full max-w-lg bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-lg p-8">
        {done ? (
          <SuccessScreen name={form.name} />
        ) : (
          <>
            <ProgressIndicator current={step} />
 
            {/* Step header */}
            <div className="mb-6">
              <h1 className="text-xl font-bold text-slate-900 dark:text-white mb-1">{STEP_TITLES[step - 1]}</h1>
              <p className="text-sm text-slate-500 dark:text-slate-400">{STEP_SUBTITLES[step - 1]}</p>
            </div>
 
            {/* Step content */}
            <div className="transition-all duration-300">
              {step === 1 && <Step1 data={form} onChange={handleChange} errors={errors} />}
              {step === 2 && <Step2 data={form} onChange={handleChange} errors={errors} />}
              {step === 3 && <Step3 data={form} onChange={handleChange} />}
              {step === 4 && <Step4 data={form} onChange={handleChange} />}
            </div>
 
            {/* Actions */}
            <div className="mt-7 flex items-center gap-3">
              {step > 1 && (
                <button onClick={back} className="px-5 py-2.5 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors">
                  Back
                </button>
              )}
              <button
                onClick={next}
                className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white bg-violet-600 hover:bg-violet-700 shadow-md shadow-violet-200 dark:shadow-violet-900/30 transition-all duration-200 active:scale-[0.98]"
              >
                {step === 4 ? "Finish Setup" : "Continue →"}
              </button>
            </div>
 
            {/* Skip for step 3 */}
            {step === 3 && (
              <p className="mt-3 text-center">
                <button onClick={() => setStep(4)} className="text-sm text-slate-400 hover:text-violet-600 dark:hover:text-violet-400 transition-colors">
                  Skip for now
                </button>
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
}
 
