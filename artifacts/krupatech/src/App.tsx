import {
  Phone, Mail, MapPin, Clock, CheckCircle2, ArrowRight, ChevronDown,
  Monitor, Printer, Network, Server, Camera, Lock, PhoneCall, Cable,
  ShieldCheck, Headphones, Award, UserCheck, Timer, FileText, Users, Workflow,
  Building2, Factory, GraduationCap, Hospital, Store, Warehouse, UtensilsCrossed, Building,
  Facebook, Linkedin, MessageCircle, Quote, Menu
} from "lucide-react";
import heroImg from "./assets/hero-it.jpg";

const services = [
  { icon: Monitor, title: "Computer & Laptop", desc: "Sales, Repair, Upgrades & Complete Support" },
  { icon: Printer, title: "Printer Services", desc: "Installation, Repair & Maintenance" },
  { icon: Network, title: "Networking Solutions", desc: "LAN, WAN, Router, Switch, Wi-Fi & Cabling" },
  { icon: Server, title: "Server & Security", desc: "Server Installation, Firewall & Network Security" },
  { icon: Camera, title: "CCTV Solutions", desc: "CCTV Installation, DVR/NVR Setup & Maintenance" },
  { icon: Lock, title: "Access Control", desc: "Biometric, Door Access & Attendance Systems" },
  { icon: PhoneCall, title: "Communication Systems", desc: "EPABX / IP PBX Solutions" },
  { icon: Cable, title: "Structured Cabling", desc: "Network Cabling & Rack Installation" },
  { icon: ShieldCheck, title: "AMC Services", desc: "Comprehensive Annual Maintenance Contracts" },
  { icon: Headphones, title: "Remote IT Support", desc: "Remote Assistance & Troubleshooting" },
];

const amcBenefits = [
  "Regular Preventive Maintenance Visits",
  "Priority Technical Support",
  "Faster Issue Resolution",
  "Network, Server & Firewall Monitoring",
  "CCTV System Health Check",
  "Remote & On-Site Support",
  "Reduced Downtime",
  "Cost-Effective IT Management",
  "Expert Guidance for Upgrades",
];

const whyUs = [
  { icon: Award, title: "18+ Years", sub: "Industry Experience" },
  { icon: UserCheck, title: "Skilled & Certified", sub: "IT Professionals" },
  { icon: Timer, title: "Quick Response", sub: "Time" },
  { icon: FileText, title: "Professional", sub: "Documentation" },
  { icon: Users, title: "Trusted by Many", sub: "Businesses" },
  { icon: Workflow, title: "End-to-End", sub: "IT Solutions" },
];

const industries = [
  { icon: Building2, name: "Corporate Offices" },
  { icon: Store, name: "Retail Stores" },
  { icon: Factory, name: "Manufacturing Companies" },
  { icon: Warehouse, name: "Warehouses" },
  { icon: GraduationCap, name: "Educational Institutions" },
  { icon: UtensilsCrossed, name: "Hotels & Restaurants" },
  { icon: Hospital, name: "Hospitals & Clinics" },
  { icon: Building, name: "Commercial Buildings" },
];

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white border-b border-border sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-6">
          <div className="flex items-center">
            <div className="text-2xl font-bold tracking-tight">
              <span className="text-foreground">Krupa</span>
              <span className="text-brand-blue">Tech</span>
            </div>
            <div className="ml-1 text-[10px] tracking-[0.3em] text-muted-foreground mt-3">COMPUTERS</div>
          </div>
          <nav className="hidden lg:flex items-center gap-1 text-sm">
            {["Home", "About Us", "Services", "AMC", "Industries", "Why Us", "Contact Us"].map((item, i) => (
              <a key={item} href="#" className={`px-4 py-2 rounded-md flex items-center gap-1 transition ${i === 0 ? "bg-brand-blue text-white" : "text-foreground hover:bg-muted"}`}>
                {item}
                {item === "Services" && <ChevronDown className="w-3 h-3" />}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <div className="hidden lg:flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-brand-blue/10 flex items-center justify-center">
                <Phone className="w-5 h-5 text-brand-blue" />
              </div>
              <div className="text-right">
                <div className="font-bold text-lg leading-tight text-foreground">73044 10123</div>
                <div className="text-[10px] text-muted-foreground">Mon - Sat: 9:00 AM - 7:00 PM</div>
              </div>
            </div>
            <button className="lg:hidden p-2 rounded-md hover:bg-muted">
              <Menu className="w-5 h-5 text-foreground" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden" style={{ background: "var(--gradient-hero)" }}>
        <div className="max-w-7xl mx-auto px-6 py-16 lg:py-20 grid lg:grid-cols-2 gap-10 items-center relative">
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-brand-blue/10 border border-brand-blue/20 text-xs font-semibold mb-6 text-brand-blue">
              18+ YEARS OF EXCELLENCE
            </span>
            <h1 className="text-4xl lg:text-5xl font-bold leading-tight mb-4 text-foreground">
              Your Trusted Partner for{" "}
              <span className="text-brand-blue block">IT Infrastructure, Networking</span>
              <span className="text-foreground">& </span>
              <span className="text-brand-blue">Security Solutions.</span>
            </h1>
            <p className="text-muted-foreground mb-6 max-w-md">
              18+ Years of Excellence in Hardware, Networking, CCTV & IT Support.
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2 mb-8 text-sm text-foreground">
              {["Reliable Support", "Quick Response", "Expert Engineers", "Affordable AMC"].map(f => (
                <div key={f} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-blue" />
                  <span>{f}</span>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-3">
              <button className="px-6 py-3 bg-brand-blue hover:bg-brand-blue/90 text-white rounded-md font-medium flex items-center gap-2 transition shadow-md">
                Our Services <ArrowRight className="w-4 h-4" />
              </button>
              <button className="px-6 py-3 border-2 border-brand-blue text-brand-blue rounded-md font-medium hover:bg-brand-blue hover:text-white transition">
                Get Free AMC Consultation
              </button>
            </div>
          </div>
          <div className="relative">
            <img src={heroImg} alt="IT infrastructure with servers and CCTV" width={1024} height={1024} className="w-full h-auto rounded-2xl shadow-2xl" />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-7xl mx-auto px-6 -mt-10 relative z-10">
        <div className="bg-white rounded-2xl shadow-xl grid grid-cols-2 md:grid-cols-4 divide-x divide-border border border-border">
          {[
            { num: "18+", label: "Years Experience", icon: Award },
            { num: "1000+", label: "Happy Clients", icon: Users },
            { num: "5000+", label: "Projects Completed", icon: CheckCircle2 },
            { num: "24/7", label: "Support Available", icon: Headphones },
          ].map(s => (
            <div key={s.label} className="p-6 flex items-center justify-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-brand-blue/10 flex items-center justify-center">
                <s.icon className="w-6 h-6 text-brand-blue" />
              </div>
              <div>
                <div className="text-3xl font-bold text-brand-blue">{s.num}</div>
                <div className="text-sm text-muted-foreground">{s.label}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <div className="text-brand-blue font-semibold tracking-wider text-sm mb-2">OUR SERVICES</div>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground">Complete IT Solutions for Your Business</h2>
            <div className="w-16 h-1 bg-brand-blue mx-auto mt-4 rounded-full" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {services.map(s => (
              <div key={s.title} className="bg-white border border-border rounded-xl p-5 text-center hover:shadow-lg hover:border-brand-blue/30 transition">
                <div className="w-14 h-14 mx-auto rounded-lg bg-brand-blue/10 flex items-center justify-center mb-3">
                  <s.icon className="w-7 h-7 text-brand-blue" />
                </div>
                <h3 className="font-semibold mb-1.5 text-sm text-foreground">{s.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <button className="px-6 py-2.5 bg-brand-blue text-white rounded-md font-medium hover:bg-brand-blue/90 transition">
              View All Services
            </button>
          </div>
        </div>
      </section>

      {/* AMC */}
      <section className="px-6 pb-16">
        <div className="max-w-7xl mx-auto rounded-2xl p-8 lg:p-10 text-white" style={{ background: "var(--gradient-amc)" }}>
          <div className="grid lg:grid-cols-[auto_1fr_auto] gap-8 items-start">
            <div className="flex justify-center">
              <div className="w-32 h-32 rounded-full bg-white/20 border-2 border-white/40 flex items-center justify-center relative">
                <ShieldCheck className="w-16 h-16 text-white" />
                <span className="absolute bottom-2 text-xs font-bold text-white">AMC</span>
              </div>
            </div>
            <div>
              <h2 className="text-2xl lg:text-3xl font-bold mb-2">Annual Maintenance Contract (AMC)</h2>
              <p className="text-white/90 font-medium mb-3">Keep Your Business Running Without Interruptions</p>
              <p className="text-white/70 text-sm mb-5 max-w-2xl">
                Our AMC services ensure your IT infrastructure remains secure, efficient and operational throughout the year with regular maintenance, priority support and faster issue resolution.
              </p>
              <button className="px-5 py-2 bg-white text-brand-blue rounded-md text-sm font-medium hover:bg-white/90 transition">
                View AMC Benefits
              </button>
            </div>
            <div className="grid sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm lg:col-span-1 col-span-full">
              {amcBenefits.map(b => (
                <div key={b} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-white/90 mt-0.5 shrink-0" />
                  <span className="text-white/85">{b}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="px-6 pb-16 bg-muted/30">
        <div className="max-w-7xl mx-auto py-12">
          <div className="text-center mb-8">
            <h2 className="text-brand-blue font-bold tracking-wider">WHY CHOOSE KRUPATECH COMPUTERS?</h2>
            <div className="w-16 h-1 bg-brand-blue mx-auto mt-3 rounded-full" />
          </div>
          <div className="border border-border rounded-xl p-6 bg-white grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {whyUs.map(w => (
              <div key={w.title} className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-brand-blue/10 flex items-center justify-center shrink-0">
                  <w.icon className="w-6 h-6 text-brand-blue" />
                </div>
                <div>
                  <div className="font-semibold text-sm text-foreground">{w.title}</div>
                  <div className="text-xs text-muted-foreground">{w.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries + Testimonial + Satisfaction */}
      <section className="px-6 pb-16">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-8 pt-8">
          <div>
            <h3 className="text-brand-blue font-bold mb-4 tracking-wide">INDUSTRIES WE SERVE</h3>
            <div className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
              {industries.map(i => (
                <div key={i.name} className="flex items-center gap-2">
                  <i.icon className="w-4 h-4 text-brand-blue" />
                  <span className="text-foreground">{i.name}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-brand-blue font-bold mb-4 tracking-wide">WHAT OUR CLIENTS SAY</h3>
            <div className="bg-muted/50 border border-border rounded-xl p-5">
              <Quote className="w-6 h-6 text-brand-blue/40 mb-2" />
              <p className="text-sm text-muted-foreground mb-3">
                KrupaTech Computers has been our trusted IT partner for over 5 years. Their support is fast, reliable and always professional.
              </p>
              <div className="text-brand-blue text-sm font-medium">– Business Owner, Pune</div>
              <div className="flex justify-center gap-1.5 mt-4">
                {[0,1,2,3,4].map(i => (
                  <div key={i} className={`w-2 h-2 rounded-full ${i === 0 ? "bg-brand-blue" : "bg-border"}`} />
                ))}
              </div>
            </div>
          </div>
          <div className="flex justify-center items-center">
            <div className="w-48 h-48 rounded-full border-[6px] border-brand-blue bg-brand-blue/5 flex flex-col items-center justify-center">
              <div className="text-4xl font-bold text-brand-blue">100%</div>
              <div className="text-xs tracking-widest text-muted-foreground mt-1">CLIENT</div>
              <div className="text-xs tracking-widest text-muted-foreground">SATISFACTION</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-white">
        <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-2 lg:grid-cols-5 gap-8">
          <div>
            <div className="text-xl font-bold mb-1">
              <span className="text-white">Krupa</span><span className="text-brand-blue" style={{filter: "brightness(1.3)"}}>Tech</span>
            </div>
            <div className="text-[10px] tracking-[0.3em] text-white/50 mb-4">COMPUTERS</div>
            <p className="text-sm text-white/70 leading-relaxed mb-4">
              We provide reliable IT infrastructure, networking, CCTV, server support and computer services to businesses, offices, schools and commercial establishments.
            </p>
            <div className="flex gap-2">
              {[Facebook, MessageCircle, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-8 h-8 rounded-full bg-brand-blue flex items-center justify-center hover:bg-brand-blue/80">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-sm tracking-wide">QUICK LINKS</h4>
            <ul className="space-y-2 text-sm text-white/70">
              {["Home","About Us","Services","AMC","Industries","Why Choose Us","Contact Us"].map(l => (
                <li key={l}><a href="#" className="hover:text-brand-blue transition" style={{filter: "brightness(1.3)"}}>{l}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-sm tracking-wide">OUR SERVICES</h4>
            <ul className="space-y-2 text-sm text-white/70">
              {["Computer & Laptop Services","Networking Solutions","Server & Security","CCTV Solutions","Access Control Systems","AMC Services","Remote IT Support"].map(l => (
                <li key={l}><a href="#" className="hover:text-white transition">{l}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-sm tracking-wide">GET IN TOUCH</h4>
            <ul className="space-y-3 text-sm text-white/70">
              <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-brand-blue" style={{filter: "brightness(1.3)"}} /> 73044 10123</li>
              <li className="flex items-center gap-2"><Mail className="w-4 h-4 text-brand-blue" style={{filter: "brightness(1.3)"}} /> info@krupatechcomputers.com</li>
              <li className="flex items-center gap-2"><MapPin className="w-4 h-4 text-brand-blue" style={{filter: "brightness(1.3)"}} /> Thane, Mumbai &amp; Navi Mumbai</li>
              <li className="flex items-center gap-2"><Clock className="w-4 h-4 text-brand-blue" style={{filter: "brightness(1.3)"}} /> Mon - Sat: 9:00 AM - 7:00 PM</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-sm tracking-wide">SEND US A MESSAGE</h4>
            <form className="space-y-2">
              <input className="w-full px-3 py-2 rounded bg-white/10 border border-white/20 text-sm placeholder-white/50 text-white" placeholder="Your Name" />
              <input className="w-full px-3 py-2 rounded bg-white/10 border border-white/20 text-sm placeholder-white/50 text-white" placeholder="Your Email" />
              <textarea rows={3} className="w-full px-3 py-2 rounded bg-white/10 border border-white/20 text-sm placeholder-white/50 text-white" placeholder="Your Message" />
              <button type="button" className="px-4 py-2 bg-brand-blue rounded text-sm font-medium hover:bg-brand-blue/90 flex items-center gap-2">
                Send Message <ArrowRight className="w-3 h-3" />
              </button>
            </form>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row justify-between items-center text-xs text-white/60 gap-2">
            <div>© 2025 KrupaTech Computers. All Rights Reserved.</div>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white">Privacy Policy</a>
              <a href="#" className="hover:text-white">Terms & Conditions</a>
            </div>
          </div>
        </div>
      </footer>

      {/* WhatsApp floating */}
      <a href="#" className="fixed bottom-6 right-6 w-12 h-12 rounded-full bg-green-500 flex items-center justify-center shadow-lg hover:scale-110 transition z-50">
        <MessageCircle className="w-6 h-6 text-white" />
      </a>
    </div>
  );
}
