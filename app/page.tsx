"use client"

import { useState } from "react"
import {
  Menu,
  X,
  Zap,
  Target,
  MessageSquare,
  Mail,
  LayoutDashboard,
  Star,
  Settings,
  Share2,
  TrendingUp,
  Check,
  ChevronRight,
  ChevronLeft,
  ArrowRight,
  MapPin,
  Phone,
  Clock,
  Users,
  BarChart3,
  Layers,
} from "lucide-react"

// ─── NAVBAR ───────────────────────────────────────────────────────────────────
function NavBar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#" className="flex items-center gap-1 text-xl font-bold text-text">
            <MapPin className="w-5 h-5 text-primary" />
            Local<span className="text-primary">Leads</span>
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-muted hover:text-primary transition-colors">
              Features
            </a>
            <a href="#calculator" className="text-sm text-muted hover:text-primary transition-colors">
              Lead Calc
            </a>
            <a href="#pricing" className="text-sm text-muted hover:text-primary transition-colors">
              Pricing
            </a>
            <a href="#" className="text-sm text-muted hover:text-primary transition-colors">
              Login
            </a>
            <a
              href="#cta"
              className="inline-flex items-center gap-2 bg-primary text-background text-sm font-semibold px-5 py-2.5 rounded-lg hover:bg-orange-400 active:scale-95 transition-all"
            >
              Get Leads
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 text-muted hover:text-text transition-colors"
            aria-label="Toggle menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="md:hidden border-t border-border py-4 space-y-3">
            <a href="#features" className="block text-sm text-muted hover:text-primary">
              Features
            </a>
            <a href="#calculator" className="block text-sm text-muted hover:text-primary">
              Lead Calc
            </a>
            <a href="#pricing" className="block text-sm text-muted hover:text-primary">
              Pricing
            </a>
            <a href="#" className="block text-sm text-muted hover:text-primary">
              Login
            </a>
            <a
              href="#cta"
              className="inline-flex items-center gap-2 bg-primary text-background text-sm font-semibold px-5 py-2.5 rounded-lg"
            >
              Get Leads <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        )}
      </div>
    </nav>
  )
}

// ─── HERO ────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 bg-surface border border-border rounded-full px-4 py-1.5 mb-8">
          <span className="w-2 h-2 bg-success rounded-full animate-pulse" />
          <span className="text-sm text-muted">Now in public beta — 500+ local businesses onboarded</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-text leading-tight mb-6">
          More Leads.<br />
          Better Leads.<br />
          <span className="text-primary">No Marketing Degree Required.</span>
        </h1>

        <p className="text-lg sm:text-xl text-muted max-w-2xl mx-auto mb-10">
          Local service businesses get buried on Google and Yelp. LocalLeads gives you your own branded
          lead capture page — with a smart quote calculator that turns visitors into paying customers.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#cta"
            className="inline-flex items-center gap-2 bg-primary text-background text-base font-semibold px-8 py-4 rounded-xl hover:bg-orange-400 active:scale-95 transition-all shadow-lg shadow-primary/25"
          >
            Start Free Trial
            <ArrowRight className="w-5 h-5" />
          </a>
          <a
            href="#calculator"
            className="inline-flex items-center gap-2 border border-border text-text text-base font-medium px-8 py-4 rounded-xl hover:border-primary hover:text-primary transition-all"
          >
            Try the Calculator
          </a>
        </div>

        <p className="mt-6 text-sm text-muted">No credit card required. 14-day free trial.</p>
      </div>
    </section>
  )
}

// ─── LEAD CALCULATOR QUIZ ─────────────────────────────────────────────────────
const SERVICE_OPTIONS = ["HVAC", "Landscaping", "Cleaning", "Home Renovation"]
const SIZE_OPTIONS = ["Studio", "1 BR", "2 BR", "3 BR", "4 BR+"]
const URGENCY_OPTIONS = ["ASAP", "Within 2 weeks", "Within a month", "Just exploring"]
const QUESTIONS = [
  { label: "What type of service do you need?", options: SERVICE_OPTIONS },
  { label: "How big is the property?", options: SIZE_OPTIONS },
  { label: "How urgent is the job?", options: URGENCY_OPTIONS },
  { label: "What's your ZIP code?", type: "input", placeholder: "e.g. 90210" },
  { label: "Your contact info", type: "contact" },
]

function LeadCalculator() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [zip, setZip] = useState("")
  const [done, setDone] = useState(false)

  const progress = ((step + 1) / QUESTIONS.length) * 100

  const handleNext = () => {
    if (step < QUESTIONS.length - 1) {
      setStep(step + 1)
    } else {
      setDone(true)
    }
  }

  const handleBack = () => {
    if (step > 0) setStep(step - 1)
  }

  const handleSelect = (val: string) => {
    setAnswers((prev) => ({ ...prev, [step]: val }))
    handleNext()
  }

  const getEstimate = () => {
    const base: Record<string, [number, number]> = {
      HVAC: [150, 800],
      Landscaping: [100, 600],
      Cleaning: [80, 300],
      "Home Renovation": [500, 5000],
    }
    const service = answers[0] || "Cleaning"
    return base[service] || [100, 500]
  }

  return (
    <section id="calculator" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-text mb-4">
            See What Your Quote Could Look Like
          </h2>
          <p className="text-muted text-lg">
            Answer 5 quick questions — get an instant estimate range. No commitment.
          </p>
        </div>

        <div className="max-w-xl mx-auto bg-surface border border-border rounded-2xl p-8 shadow-2xl">
          {!done ? (
            <>
              {/* Progress bar */}
              <div className="mb-8">
                <div className="flex justify-between text-sm text-muted mb-2">
                  <span>Question {step + 1} of {QUESTIONS.length}</span>
                  <span>{Math.round(progress)}%</span>
                </div>
                <div className="w-full bg-border rounded-full h-2">
                  <div
                    className="bg-primary h-2 rounded-full transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              {/* Question */}
              <h3 className="text-xl font-bold text-text mb-6">{QUESTIONS[step].label}</h3>

              {/* Options */}
              {QUESTIONS[step].type === "input" ? (
                <div className="space-y-4">
                  <input
                    type="text"
                    value={zip}
                    onChange={(e) => setZip(e.target.value)}
                    placeholder={QUESTIONS[step].placeholder}
                    className="w-full bg-background border border-border rounded-xl px-4 py-3 text-text placeholder-muted focus:outline-none focus:border-primary transition-colors"
                    onKeyDown={(e) => e.key === "Enter" && zip && handleNext()}
                  />
                  <button
                    onClick={handleNext}
                    disabled={!zip}
                    className="w-full bg-primary text-background font-semibold py-3 rounded-xl hover:bg-orange-400 active:scale-95 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Continue
                  </button>
                </div>
              ) : QUESTIONS[step].type === "contact" ? (
                <div className="space-y-4">
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full bg-background border border-border rounded-xl px-4 py-3 text-text placeholder-muted focus:outline-none focus:border-primary transition-colors"
                  />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Phone number"
                    className="w-full bg-background border border-border rounded-xl px-4 py-3 text-text placeholder-muted focus:outline-none focus:border-primary transition-colors"
                  />
                  <button
                    onClick={handleNext}
                    disabled={!name || !phone}
                    className="w-full bg-primary text-background font-semibold py-3 rounded-xl hover:bg-orange-400 active:scale-95 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Get My Estimate
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  {QUESTIONS[step].options!.map((opt) => (
                    <button
                      key={opt}
                      onClick={() => handleSelect(opt)}
                      className={`text-left px-4 py-3 rounded-xl border transition-all text-sm font-medium ${
                        answers[step] === opt
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border bg-background text-text hover:border-primary"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              )}

              {/* Navigation */}
              <div className="flex justify-between mt-6">
                <button
                  onClick={handleBack}
                  disabled={step === 0}
                  className="inline-flex items-center gap-1 text-sm text-muted hover:text-text disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" /> Back
                </button>
                <span className="text-sm text-muted">
                  {step === 0 ? "Step 1" : step === 1 ? "Step 2" : step === 2 ? "Step 3" : step === 3 ? "Step 4" : "Step 5"}
                </span>
              </div>
            </>
          ) : (
            /* Result */
            <div className="text-center">
              <div className="w-16 h-16 bg-success/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="w-8 h-8 text-success" />
              </div>
              <h3 className="text-2xl font-bold text-text mb-2">Here's Your Estimate</h3>
              <p className="text-muted mb-6">
                Based on <span className="text-text font-medium">{answers[0]}</span> for a{" "}
                <span className="text-text font-medium">{answers[1]}</span> property
              </p>
              <div className="bg-background border border-border rounded-xl p-6 mb-6">
                <p className="text-sm text-muted mb-1">Estimated range</p>
                <p className="text-4xl font-bold text-primary">
                  ${getEstimate()[0]} – ${getEstimate()[1]}
                </p>
                <p className="text-sm text-muted mt-2">Final quote after in-person assessment</p>
              </div>
              <a
                href="#cta"
                className="inline-flex items-center gap-2 bg-primary text-background font-semibold px-8 py-4 rounded-xl hover:bg-orange-400 active:scale-95 transition-all"
              >
                Get Your Full Quote <ArrowRight className="w-5 h-5" />
              </a>
              <button
                onClick={() => { setStep(0); setAnswers({}); setDone(false); setName(""); setPhone(""); setZip(""); }}
                className="block mx-auto mt-4 text-sm text-muted hover:text-primary transition-colors"
              >
                Start over
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

// ─── FEATURES GRID ───────────────────────────────────────────────────────────
const FEATURES = [
  {
    icon: <Zap className="w-6 h-6 text-primary" />,
    title: "Smart Quote Calculator",
    desc: "Let visitors self-service an estimate in 60 seconds. Higher intent leads, less back-and-forth.",
  },
  {
    icon: <Target className="w-6 h-6 text-primary" />,
    title: "Instant Lead Capture",
    desc: "Every quiz completion = a warm lead with contact info ready for your CRM. Zero friction.",
  },
  {
    icon: <MessageSquare className="w-6 h-6 text-primary" />,
    title: "SMS Auto-Responders",
    desc: "Send instant text replies the moment a lead comes in. Most leads go cold in under 5 minutes.",
  },
  {
    icon: <Mail className="w-6 h-6 text-primary" />,
    title: "Email Sequences",
    desc: "Automated follow-up emails that nurture leads while you sleep. Fully customizable.",
  },
  {
    icon: <LayoutDashboard className="w-6 h-6 text-primary" />,
    title: "CRM Dashboard",
    desc: "See every lead, their answers, estimate range, and follow-up status in one clean dashboard.",
  },
  {
    icon: <Star className="w-6 h-6 text-primary" />,
    title: "Google Reviews Integration",
    desc: "Automatically ask happy customers to leave a Google review at the perfect moment.",
  },
]

function FeaturesGrid() {
  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-surface">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-text mb-4">
            Everything You Need to Fill Your Pipeline
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            From first click to signed contract — LocalLeads handles the whole lead journey.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((f, i) => (
            <div
              key={i}
              className="bg-background border border-border rounded-2xl p-6 hover:-translate-y-1 hover:border-primary/50 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-primary/15 rounded-xl flex items-center justify-center mb-4">
                {f.icon}
              </div>
              <h3 className="text-lg font-bold text-text mb-2">{f.title}</h3>
              <p className="text-muted text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── HOW IT WORKS ─────────────────────────────────────────────────────────────
const STEPS = [
  {
    icon: <Settings className="w-7 h-7" />,
    step: "01",
    title: "Setup Your Page",
    desc: "Pick your service types, upload your logo, set your brand colors. Takes 10 minutes.",
  },
  {
    icon: <Layers className="w-7 h-7" />,
    step: "02",
    title: "Add Your Pricing Logic",
    desc: "Tell us your base rates and multipliers. We build the quote engine around your business.",
  },
  {
    icon: <Share2 className="w-7 h-7" />,
    step: "03",
    title: "Share Your Link",
    desc: "Get a unique LocalLeads URL. Drop it in your Google Business profile, Nextdoor, flyers, texts.",
  },
  {
    icon: <TrendingUp className="w-7 h-7" />,
    step: "04",
    title: "Leads Pour In",
    desc: "Qualified leads land in your dashboard with full context. SMS fires instantly. You're in control.",
  },
]

function HowItWorks() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-text mb-4">How It Works</h2>
          <p className="text-muted text-lg">Up and running in under 15 minutes.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {STEPS.map((s, i) => (
            <div key={i} className="text-center">
              <div className="relative inline-flex mb-6">
                <div className="w-16 h-16 bg-primary/15 rounded-2xl flex items-center justify-center text-primary">
                  {s.icon}
                </div>
                <span className="absolute -top-2 -right-2 bg-primary text-background text-xs font-bold w-7 h-7 rounded-full flex items-center justify-center">
                  {i + 1}
                </span>
              </div>
              <h3 className="text-lg font-bold text-text mb-2">{s.title}</h3>
              <p className="text-muted text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── STATS ────────────────────────────────────────────────────────────────────
function Stats() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-surface border-y border-border">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div>
            <p className="text-5xl font-bold text-primary mb-2">2.4M+</p>
            <p className="text-muted">Leads generated in 2025</p>
          </div>
          <div>
            <p className="text-5xl font-bold text-secondary mb-2">18 min</p>
            <p className="text-muted">Average time from lead to response</p>
          </div>
          <div>
            <p className="text-5xl font-bold text-success mb-2">94%</p>
            <p className="text-muted">Businesses see leads improve within 30 days</p>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── TESTIMONIALS ────────────────────────────────────────────────────────────
const TESTIMONIALS = [
  {
    quote:
      "I used to spend $800/mo on Google Ads and get 3 leads. With LocalLeads I'm getting 15+ qualified leads a week for a fraction of that cost.",
    name: "Marcus T.",
    business: "Atlas HVAC, Phoenix AZ",
    initial: "M",
  },
  {
    quote:
      "The quote calculator alone is worth it. Customers show up knowing the ballpark — no more people ghosting after a $3,000 estimate.",
    name: "Sandra K.",
    business: "Green Thumb Landscaping, Austin TX",
    initial: "S",
  },
  {
    quote:
      "Setup took 20 minutes. The SMS autoresponder fires the second someone submits and I've already closed 4 jobs from it.",
    name: "Derek R.",
    business: "Blue Ribbon Cleaning, Chicago IL",
    initial: "D",
  },
]

function Testimonials() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-text mb-4">
            Trusted by Local Businesses Across the Country
          </h2>
          <p className="text-muted text-lg">Real results from real service pros.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <div
              key={i}
              className="bg-surface border border-border rounded-2xl p-6 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-4 h-4 text-primary fill-primary" />
                ))}
              </div>
              <p className="text-text text-sm leading-relaxed mb-6">"{t.quote}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center text-primary font-bold text-sm">
                  {t.initial}
                </div>
                <div>
                  <p className="text-text text-sm font-semibold">{t.name}</p>
                  <p className="text-muted text-xs">{t.business}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── PRICING ─────────────────────────────────────────────────────────────────
const PLANS = [
  {
    name: "Starter",
    price: "29",
    period: "/mo",
    desc: "Perfect for solo pros just getting started with digital leads.",
    features: [
      "100 leads per month",
      "5-question quote calculator",
      "Email follow-up sequences",
      "Basic CRM dashboard",
      "Email support",
    ],
    cta: "Start Free Trial",
    highlight: false,
  },
  {
    name: "Growth",
    price: "79",
    period: "/mo",
    desc: "For established shops that need more leads and faster follow-up.",
    features: [
      "500 leads per month",
      "Smart quote calculator",
      "SMS auto-responders",
      "Email + SMS sequences",
      "Full CRM dashboard",
      "Google Reviews integration",
      "Priority support",
    ],
    cta: "Start Free Trial",
    highlight: true,
    badge: "Most Popular",
  },
  {
    name: "Pro",
    price: "149",
    period: "/mo",
    desc: "Full power for agencies and teams running multiple service pages.",
    features: [
      "Unlimited leads",
      "Smart quote calculator",
      "SMS + Email sequences",
      "Full CRM dashboard",
      "Google Reviews integration",
      "API access",
      "White-label pages",
      "Dedicated account manager",
    ],
    cta: "Start Free Trial",
    highlight: false,
  },
]

function Pricing() {
  return (
    <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-surface">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-text mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-muted text-lg">
            No setup fees. No per-lead surprise charges. Pick a plan and start getting leads.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PLANS.map((plan, i) => (
            <div
              key={i}
              className={`relative rounded-2xl p-8 ${
                plan.highlight
                  ? "bg-background border-2 border-primary shadow-xl shadow-primary/10"
                  : "bg-background border border-border"
              }`}
            >
              {plan.badge && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-background text-xs font-bold px-3 py-1 rounded-full">
                  {plan.badge}
                </span>
              )}
              <h3 className="text-xl font-bold text-text mb-1">{plan.name}</h3>
              <p className="text-muted text-sm mb-4">{plan.desc}</p>
              <div className="flex items-end gap-1 mb-6">
                <span className="text-4xl font-bold text-text">${plan.price}</span>
                <span className="text-muted text-sm mb-1">{plan.period}</span>
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((f, j) => (
                  <li key={j} className="flex items-start gap-2 text-sm text-text">
                    <Check className="w-4 h-4 text-success mt-0.5 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#cta"
                className={`block text-center font-semibold py-3 rounded-xl transition-all active:scale-95 ${
                  plan.highlight
                    ? "bg-primary text-background hover:bg-orange-400"
                    : "border border-border text-text hover:border-primary hover:text-primary"
                }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── CTA BANNER ──────────────────────────────────────────────────────────────
function CTABanner() {
  return (
    <section id="cta" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center bg-surface border border-border rounded-3xl p-12 sm:p-16 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="relative">
          <h2 className="text-3xl sm:text-4xl font-bold text-text mb-4">
            Ready to Fill Your Pipeline?
          </h2>
          <p className="text-muted text-lg mb-8 max-w-xl mx-auto">
            Join 500+ local service businesses using LocalLeads to generate more, better leads — without
            needing a marketing degree.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#"
              className="inline-flex items-center gap-2 bg-primary text-background text-base font-semibold px-8 py-4 rounded-xl hover:bg-orange-400 active:scale-95 transition-all shadow-lg shadow-primary/25"
            >
              Start Your Free 14-Day Trial
              <ArrowRight className="w-5 h-5" />
            </a>
            <p className="text-sm text-muted">No credit card required</p>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="py-16 px-4 sm:px-6 lg:px-8 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <a href="#" className="flex items-center gap-1 text-xl font-bold text-text mb-4">
              <MapPin className="w-5 h-5 text-primary" />
              Local<span className="text-primary">Leads</span>
            </a>
            <p className="text-muted text-sm leading-relaxed">
              More leads. Better leads.<br />No marketing degree required.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-text font-semibold text-sm mb-4">Product</h4>
            <ul className="space-y-2">
              {["Features", "Pricing", "Calculator", "API Docs", "Integrations"].map((l) => (
                <li key={l}>
                  <a href="#" className="text-sm text-muted hover:text-primary transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-text font-semibold text-sm mb-4">Company</h4>
            <ul className="space-y-2">
              {["About", "Blog", "Careers", "Press", "Contact"].map((l) => (
                <li key={l}>
                  <a href="#" className="text-sm text-muted hover:text-primary transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-text font-semibold text-sm mb-4">Legal</h4>
            <ul className="space-y-2">
              {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((l) => (
                <li key={l}>
                  <a href="#" className="text-sm text-muted hover:text-primary transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted">
            &copy; {new Date().getFullYear()} LocalLeads, Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-muted hover:text-primary transition-colors" aria-label="Twitter">
              <X className="w-4 h-4" />
            </a>
            <a href="#" className="text-muted hover:text-primary transition-colors" aria-label="LinkedIn">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

// ─── PAGE ─────────────────────────────────────────────────────────────────────
export default function Home() {
  return (
    <main>
      <NavBar />
      <Hero />
      <LeadCalculator />
      <FeaturesGrid />
      <HowItWorks />
      <Stats />
      <Testimonials />
      <Pricing />
      <CTABanner />
      <Footer />
    </main>
  )
}
