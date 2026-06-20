import { useState } from "react";
import {
  Monitor, Printer, Network, Server, Camera, Lock,
  PhoneCall, Cable, ShieldCheck, Headphones,
  CheckCircle2, ArrowRight, ArrowLeft, Phone, Mail, MapPin,
  Building2, User, MessageSquare, Loader2
} from "lucide-react";

const ALL_SERVICES = [
  { icon: Monitor,     label: "Computer & Laptop Services",  desc: "Sales, Repair & Upgrades" },
  { icon: Printer,     label: "Printer Services",             desc: "Installation & Maintenance" },
  { icon: Network,     label: "Networking Solutions",         desc: "LAN, WAN, Wi-Fi, Switches" },
  { icon: Server,      label: "Server & Security",            desc: "Server Setup & Firewall" },
  { icon: Camera,      label: "CCTV Solutions",               desc: "DVR/NVR Setup & Maintenance" },
  { icon: Lock,        label: "Access Control Systems",       desc: "Biometric & Door Access" },
  { icon: PhoneCall,   label: "Communication Systems",        desc: "EPABX / IP PBX" },
  { icon: Cable,       label: "Structured Cabling",           desc: "Network Cabling & Rack" },
  { icon: ShieldCheck, label: "AMC Services",                 desc: "Annual Maintenance Contract" },
  { icon: Headphones,  label: "Remote IT Support",            desc: "Remote Assistance" },
];

const AMC_OPTIONS = [
  { value: "yes-new",      label: "Yes — I want a new AMC" },
  { value: "yes-renewal",  label: "Yes — Renewing existing AMC" },
  { value: "not-sure",     label: "Not sure — need more info" },
  { value: "no",           label: "No AMC required" },
];

type Status = "idle" | "sending" | "success" | "error";

export default function QuotePage() {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [amc, setAmc] = useState("");
  const [devices, setDevices] = useState("");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState("");
  const [notes, setNotes] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const toggleService = (label: string) => {
    setSelectedServices(prev =>
      prev.includes(label) ? prev.filter(s => s !== label) : [...prev, label]
    );
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!name.trim())  e.name  = "Full name is required";
    if (!phone.trim()) e.phone = "Phone number is required";
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) e.email = "Valid email is required";
    if (selectedServices.length === 0 && !amc) e.services = "Please select at least one service or AMC option";
    return e;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setStatus("sending");

    const serviceList = selectedServices.length
      ? `Services Required:\n${selectedServices.map(s => `  • ${s}`).join("\n")}`
      : "";
    const amcLine   = amc      ? `\nAMC Requirement: ${AMC_OPTIONS.find(o => o.value === amc)?.label}` : "";
    const devLine   = devices  ? `\nNumber of Devices/Computers: ${devices}` : "";
    const compLine  = company  ? `\nCompany/Organisation: ${company}` : "";
    const locLine   = location ? `\nService Location: ${location}` : "";
    const notesLine = notes    ? `\nAdditional Notes:\n${notes}` : "";

    const message = [serviceList, amcLine, devLine, compLine, locLine, notesLine]
      .filter(Boolean).join("\n").trim();

    try {
      const base = import.meta.env.BASE_URL ?? "/";
      const apiBase = base.endsWith("/") ? base.slice(0, -1) : base;
      const res = await fetch(`${apiBase}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), email: email.trim(), message }),
      });
      if (res.ok) {
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="min-h-screen bg-[#f4f7fe] flex flex-col items-center justify-center px-4">
        <div className="bg-white rounded-2xl shadow-xl p-10 max-w-md w-full text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-green-500" />
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-2">Quotation Request Sent!</h2>
          <p className="text-muted-foreground mb-6">
            Thank you, <span className="font-semibold text-foreground">{name}</span>. Our team will review your requirements and get back to you within one business day.
          </p>
          <div className="bg-muted/40 rounded-xl p-4 text-sm text-left space-y-1 mb-6">
            <div className="flex gap-2"><Phone className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" /><span>73044 10123</span></div>
            <div className="flex gap-2"><Mail className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" /><span>info@krupatechcomputers.com</span></div>
            <div className="flex gap-2"><MapPin className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" /><span>Thane, Mumbai &amp; Navi Mumbai</span></div>
          </div>
          <button
            onClick={() => window.close()}
            className="w-full py-3 bg-brand-blue text-white rounded-lg font-medium hover:bg-brand-blue/90 transition"
          >
            Close Tab
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f4f7fe]">
      {/* Header */}
      <header className="bg-white border-b border-border shadow-sm sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="/" className="flex items-center gap-1">
            <div className="text-2xl font-bold tracking-tight">
              <span className="text-foreground">Krupa</span>
              <span className="text-brand-blue">Tech</span>
            </div>
            <div className="text-[10px] tracking-[0.3em] text-muted-foreground mt-3 ml-1">COMPUTERS</div>
          </a>
          <div className="text-right hidden sm:block">
            <div className="text-sm font-bold text-foreground">Request a Quotation</div>
            <div className="text-xs text-muted-foreground">We'll respond within 1 business day</div>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8 pb-16">
        {/* Page heading */}
        <div className="text-center mb-8">
          <div className="inline-block px-4 py-1.5 rounded-full bg-brand-blue/10 border border-brand-blue/20 text-xs font-semibold text-brand-blue mb-3">
            FREE QUOTATION — NO OBLIGATION
          </div>
          <h1 className="text-3xl font-bold text-foreground">Get a Custom IT Quote</h1>
          <p className="text-muted-foreground mt-2 max-w-xl mx-auto text-sm">
            Select the services you need, fill in your details, and our team will send you a tailored proposal.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* ── STEP 1: Services ── */}
          <div className="bg-white rounded-2xl shadow-sm border border-border overflow-hidden">
            <div className="bg-brand-blue px-6 py-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white font-bold text-sm">1</div>
                <div>
                  <h2 className="text-white font-semibold">Select Services Required</h2>
                  <p className="text-white/70 text-xs">Choose all that apply — you can select multiple</p>
                </div>
              </div>
            </div>
            <div className="p-6">
              {errors.services && (
                <p className="text-red-500 text-xs mb-4 flex items-center gap-1">
                  <span>⚠</span> {errors.services}
                </p>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {ALL_SERVICES.map(s => {
                  const checked = selectedServices.includes(s.label);
                  return (
                    <button
                      type="button"
                      key={s.label}
                      onClick={() => toggleService(s.label)}
                      className={`flex items-center gap-3 p-4 rounded-xl border-2 text-left transition group ${
                        checked
                          ? "border-brand-blue bg-brand-blue/5"
                          : "border-border hover:border-brand-blue/40 hover:bg-muted/30"
                      }`}
                    >
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition ${
                        checked ? "bg-brand-blue" : "bg-muted group-hover:bg-brand-blue/10"
                      }`}>
                        <s.icon className={`w-5 h-5 ${checked ? "text-white" : "text-brand-blue"}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className={`text-sm font-semibold leading-tight ${checked ? "text-brand-blue" : "text-foreground"}`}>
                          {s.label}
                        </div>
                        <div className="text-xs text-muted-foreground">{s.desc}</div>
                      </div>
                      <div className={`w-5 h-5 rounded border-2 flex items-center justify-center shrink-0 transition ${
                        checked ? "border-brand-blue bg-brand-blue" : "border-border"
                      }`}>
                        {checked && <CheckCircle2 className="w-3 h-3 text-white" />}
                      </div>
                    </button>
                  );
                })}
              </div>
              {selectedServices.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {selectedServices.map(s => (
                    <span key={s} className="inline-flex items-center gap-1 px-3 py-1 bg-brand-blue/10 text-brand-blue text-xs rounded-full font-medium">
                      {s}
                      <button type="button" onClick={() => toggleService(s)} className="hover:text-red-500 ml-1">×</button>
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* ── STEP 2: AMC ── */}
          <div className="bg-white rounded-2xl shadow-sm border border-border overflow-hidden">
            <div className="bg-foreground px-6 py-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white font-bold text-sm">2</div>
                <div>
                  <h2 className="text-white font-semibold">Annual Maintenance Contract (AMC)</h2>
                  <p className="text-white/60 text-xs">Comprehensive IT support plans for your business</p>
                </div>
              </div>
            </div>
            <div className="p-6">
              <p className="text-sm text-muted-foreground mb-4">Are you interested in an AMC for your IT infrastructure?</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
                {AMC_OPTIONS.map(opt => (
                  <button
                    type="button"
                    key={opt.value}
                    onClick={() => setAmc(opt.value)}
                    className={`flex items-center gap-3 p-4 rounded-xl border-2 text-left transition ${
                      amc === opt.value
                        ? "border-brand-blue bg-brand-blue/5"
                        : "border-border hover:border-brand-blue/30"
                    }`}
                  >
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition ${
                      amc === opt.value ? "border-brand-blue" : "border-border"
                    }`}>
                      {amc === opt.value && <div className="w-2.5 h-2.5 rounded-full bg-brand-blue" />}
                    </div>
                    <span className={`text-sm font-medium ${amc === opt.value ? "text-brand-blue" : "text-foreground"}`}>
                      {opt.label}
                    </span>
                  </button>
                ))}
              </div>
              {(amc === "yes-new" || amc === "yes-renewal") && (
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">
                    How many computers / devices need to be covered?
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={devices}
                    onChange={e => setDevices(e.target.value)}
                    placeholder="e.g. 10"
                    className="w-full sm:w-48 px-4 py-2.5 rounded-lg border border-border text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue"
                  />
                </div>
              )}
            </div>
          </div>

          {/* ── STEP 3: Contact Details ── */}
          <div className="bg-white rounded-2xl shadow-sm border border-border overflow-hidden">
            <div className="bg-gradient-to-r from-brand-blue to-blue-500 px-6 py-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white font-bold text-sm">3</div>
                <div>
                  <h2 className="text-white font-semibold">Your Contact Details</h2>
                  <p className="text-white/70 text-xs">So we can send you the quotation</p>
                </div>
              </div>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                      value={name}
                      onChange={e => setName(e.target.value)}
                      placeholder="Rajesh Kumar"
                      className={`w-full pl-9 pr-4 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue ${errors.name ? "border-red-400" : "border-border"}`}
                    />
                  </div>
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                </div>

                {/* Company */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">
                    Company / Organisation
                  </label>
                  <div className="relative">
                    <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                      value={company}
                      onChange={e => setCompany(e.target.value)}
                      placeholder="ABC Enterprises Pvt. Ltd."
                      className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-border text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue"
                    />
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                      type="tel"
                      value={phone}
                      onChange={e => setPhone(e.target.value)}
                      placeholder="98765 43210"
                      className={`w-full pl-9 pr-4 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue ${errors.phone ? "border-red-400" : "border-border"}`}
                    />
                  </div>
                  {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                      type="email"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      placeholder="rajesh@company.com"
                      className={`w-full pl-9 pr-4 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue ${errors.email ? "border-red-400" : "border-border"}`}
                    />
                  </div>
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                </div>

                {/* Location */}
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-foreground mb-1.5">
                    Your Location / Area
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                      value={location}
                      onChange={e => setLocation(e.target.value)}
                      placeholder="e.g. Thane West, Mumbai, Navi Mumbai…"
                      className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-border text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue"
                    />
                  </div>
                </div>

                {/* Notes */}
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-foreground mb-1.5">
                    Additional Requirements or Notes
                  </label>
                  <div className="relative">
                    <MessageSquare className="absolute left-3 top-3.5 w-4 h-4 text-muted-foreground" />
                    <textarea
                      value={notes}
                      onChange={e => setNotes(e.target.value)}
                      rows={3}
                      placeholder="Describe your current IT setup, any urgent issues, preferred timeline, budget range, etc."
                      className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-border text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue resize-none"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Summary + Submit */}
          <div className="bg-white rounded-2xl shadow-sm border border-border p-6">
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
              {/* Mini summary */}
              <div className="text-sm text-muted-foreground space-y-1">
                <div className="font-semibold text-foreground">Your Request Summary</div>
                <div>
                  {selectedServices.length > 0
                    ? <span className="text-brand-blue font-medium">{selectedServices.length} service{selectedServices.length > 1 ? "s" : ""} selected</span>
                    : <span className="text-muted-foreground">No services selected yet</span>}
                </div>
                {amc && (
                  <div className="text-xs">{AMC_OPTIONS.find(o => o.value === amc)?.label}</div>
                )}
              </div>

              <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => window.history.back()}
                  className="flex items-center justify-center gap-2 px-5 py-3 border border-border rounded-lg text-sm font-medium hover:bg-muted transition"
                >
                  <ArrowLeft className="w-4 h-4" /> Back to Website
                </button>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="flex items-center justify-center gap-2 px-8 py-3 bg-brand-blue text-white rounded-lg text-sm font-semibold hover:bg-brand-blue/90 transition shadow-md disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {status === "sending" ? (
                    <><Loader2 className="w-4 h-4 animate-spin" /> Sending…</>
                  ) : (
                    <>Submit Quotation Request <ArrowRight className="w-4 h-4" /></>
                  )}
                </button>
              </div>
            </div>

            {status === "error" && (
              <p className="text-red-500 text-sm mt-4 text-center">
                Something went wrong. Please call us directly on <a href="tel:7304410123" className="font-bold underline">73044 10123</a>.
              </p>
            )}
          </div>

          {/* Trust bar */}
          <div className="grid grid-cols-3 gap-4 text-center">
            {[
              { icon: CheckCircle2, label: "Free Consultation" },
              { icon: Phone,        label: "Quick Response" },
              { icon: ShieldCheck,  label: "No Hidden Charges" },
            ].map(item => (
              <div key={item.label} className="bg-white rounded-xl border border-border p-4 flex flex-col items-center gap-2">
                <div className="w-9 h-9 rounded-full bg-brand-blue/10 flex items-center justify-center">
                  <item.icon className="w-4 h-4 text-brand-blue" />
                </div>
                <span className="text-xs font-medium text-foreground">{item.label}</span>
              </div>
            ))}
          </div>

        </form>
      </main>

      {/* Footer strip */}
      <footer className="bg-foreground text-white/60 text-xs text-center py-4">
        © 2025 KrupaTech Computers · Thane, Mumbai &amp; Navi Mumbai ·{" "}
        <a href="tel:7304410123" className="text-white hover:underline">73044 10123</a>
      </footer>
    </div>
  );
}
