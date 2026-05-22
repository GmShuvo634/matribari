import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import {
  Mail, Phone, Facebook, Twitter, Instagram, Linkedin, Globe, User,
  ChevronDown, Search, CheckCircle2, Heart, UserPlus, Users, MessageCircle,
  Plus, Minus, MapPin, LogOut, Play, IdCard, ShieldCheck, MessageSquareText,
  Star, ChevronUp, UserRound, Check, Smile
} from "lucide-react";
import heroImg from "@/assets/hero-wedding.jpg";
import aboutImg from "@/assets/about-couple.jpg";
import { useDemoAuth, setUser } from "@/lib/demo-auth";

export default function HomePage() {
  return <Index />;
}

const navLinks = ["Home", "Packages", "Members", "Stories", "Contact"];

const packages = [
  { name: "Free", price: "0.00", duration: 30, contact: 20, interest: 50, image: 20, featured: false },
  { name: "One Day", price: "1.00", duration: 1, contact: 10, interest: 10, image: 10, featured: false },
  { name: "Gold", price: "29.00", duration: 30, contact: 100, interest: 100, image: 50, featured: true },
  { name: "Diamond", price: "49.00", duration: 30, contact: 150, interest: 150, image: 10, featured: false },
];

const steps = [
  { n: 1, title: "Create Account", desc: "Register quickly, set up your profile, and personalize preferences.", icon: UserPlus },
  { n: 2, title: "Search Your Partner", desc: "Explore profiles, apply filters, and find your perfect match.", icon: Search },
  { n: 3, title: "Start Communication", desc: "Send messages, interact, and build a meaningful relationship easily.", icon: MessageCircle },
];

const stories = [
  { name: "Elina and Torrens", excerpt: "Ravi from India and Sara from the UK never thought they'd find love on..." },
  { name: "Ava & Daniel", excerpt: "After a painful divorce, Elina had almost given up on love. She was he..." },
  { name: "David and Jonnas", excerpt: "Mira and Arjun were complete strangers when their parents created thei..." },
  { name: "Mira & Arjun", excerpt: "Megha had been hesitant about online matchmaking but decided to give i..." },
];

const testimonials = [
  {
    name: "James Anderson",
    role: "Doctor",
    stars: 5,
    img: "https://i.pravatar.cc/120?img=12",
    text: "MatriLab helped me find the love of my life. The process was smooth, and the platform made everything feel comfortable and easy. Truly life-changing!",
  },
  {
    name: "Ursula Crane",
    role: "Software Engineer",
    stars: 4,
    img: "https://i.pravatar.cc/120?img=47",
    text: "Thanks to MatriLab, I met my perfect match. The communication features and compatibility matching helped me connect with someone who truly shares my values and goals.",
  },
  {
    name: "Jackson Guerrero",
    role: "Business Man",
    stars: 5,
    img: "https://i.pravatar.cc/120?img=32",
    text: "I was skeptical at first, but MatriLab made the whole experience enjoyable. I found someone who understands me completely, and I couldn’t be happier!",
  },
];

const faqs = [
  { q: "What is Matrimonial site?", a: "A matrimonial site is an online platform designed to help individuals find a life partner for marriage. These sites allow users to create personal profiles, specify their preferences, and search for compatible matches based on various criteria such as age, religion, location, and interests. Matrimonial sites typically cater to people seeking serious, long-term relationships, often focusing on compatibility and shared values." },
  { q: "What is our stories?", a: "Our Stories section on Matrilab showcases real-life success stories of couples who found their perfect match through our platform. These heartfelt stories highlight how our users met, overcame challenges, and built lasting relationships." },
  { q: "What's about package?", a: "Matrilab offers various matrimonial packages designed to meet different user needs. Packages range from basic to premium, offering features like advanced search filters, unlimited messaging, and profile visibility." },
  { q: "Is it age restricted?", a: "Matrilab is designed for individuals above the legal age of marriage, typically 18 years or older, to ensure users are mature enough to engage in meaningful relationships." },
  { q: "How it works?", a: "MatriLab makes finding your ideal partner easy with a simple three-step process: create an account, search for your partner using advanced filters, and start communication through our secure messaging system." },
  { q: "How will have make partner?", a: "To find a partner on Matrilab, start by creating a detailed profile. Explore and search through available profiles using filters like age, location, and values. Send a connection request or message to start a conversation." },
  { q: "How to purchase package?", a: "Sign up or log in to your account, navigate to the Matrimonial Packages section, select a package that suits you and click Buy Now. After payment, your package will be activated immediately." },
  { q: "What about our services?", a: "Matrilab offers a comprehensive matchmaking platform with personalized matrimonial packages, detailed profile creation, compatibility matching, and secure communication channels with verified member profiles." },
];

const stats = [
  { value: "80", label: "Latest Profile" },
  { value: "80", label: "Successful Stories" },
  { value: "80", label: "Happy Users" },
  { value: "80", label: "Our Achievement" },
];

function Logo() {
  return (
    <div className="flex items-center gap-2">
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-brand text-white">
        <Heart className="h-5 w-5 fill-current" />
      </div>
      <div className="leading-none">
        <div className="font-display text-2xl font-bold">
          <span className="text-ink">Matri</span><span className="text-gradient-brand">Lab</span>
        </div>
        <div className="text-[8px] tracking-[0.2em] text-muted-foreground">THE ULTIMATE MATRIMONY PLATFORM</div>
      </div>
    </div>
  );
}

function TopBar() {
  return (
    <div className="border-b border-border bg-background">
      <div className="container mx-auto flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-sm">
        <div className="flex flex-wrap items-center gap-5">
          <a href="mailto:test@site.com" className="flex items-center gap-2 text-muted-foreground hover:text-primary">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-soft text-primary"><Mail className="h-3.5 w-3.5" /></span>
            test@site.com
          </a>
          <span className="hidden h-4 w-px bg-border sm:block" />
          <a href="tel:+001001001" className="flex items-center gap-2 text-muted-foreground hover:text-primary">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-soft text-primary"><Phone className="h-3.5 w-3.5" /></span>
            + (001) 001 001
          </a>
        </div>
        <div className="flex items-center gap-2">
          {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
            <a key={i} href="#" className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted-foreground transition hover:border-primary hover:bg-primary hover:text-primary-foreground">
              <Icon className="h-3.5 w-3.5" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

function Header() {
  const [active, setActive] = useState("Home");
  const user = useDemoAuth();
  const navigate = useNavigate();
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
      <div className="container mx-auto flex items-center justify-between gap-6 px-4 py-4">
        <Logo />
        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((l) => (
            <button
              key={l}
              onClick={() => setActive(l)}
              className={`relative text-sm font-semibold transition ${active === l ? "text-primary" : "text-ink hover:text-primary"}`}
            >
              {l}
              {active === l && <span className="absolute -bottom-2 left-0 h-0.5 w-full bg-primary" />}
            </button>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <button className="hidden items-center gap-2 rounded-md border border-border px-3 py-2 text-sm sm:flex">
            <Globe className="h-4 w-4" /> English <ChevronDown className="h-3 w-3" />
          </button>
          {user ? (
            <>
              <Link to="/dashboard" className="flex items-center gap-2 rounded-md bg-gradient-brand px-4 py-2 text-sm font-semibold text-primary-foreground shadow-card transition hover:opacity-90">
                <User className="h-4 w-4" /> {user.name}
              </Link>
              <button
                onClick={() => { setUser(null); navigate("/"); }}
                className="hidden items-center gap-1.5 rounded-md border border-border px-3 py-2 text-sm font-semibold hover:border-primary hover:text-primary sm:flex"
              >
                <LogOut className="h-4 w-4" /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="flex items-center gap-2 rounded-md bg-gradient-brand px-4 py-2 text-sm font-semibold text-primary-foreground shadow-card transition hover:opacity-90">
                <User className="h-4 w-4" /> Login
              </Link>
              <Link to="/register" className="hidden rounded-md border border-primary px-4 py-2 text-sm font-semibold text-primary hover:bg-primary hover:text-primary-foreground sm:block">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

function Select({ label, options }: { label: string; options: string[] }) {
  return (
    <div className="relative">
      <label className="absolute -top-2 left-3 bg-card px-1 text-xs font-medium text-primary">{label}</label>
      <select className="w-full appearance-none rounded-md border border-border bg-card px-4 py-3 pr-9 text-sm text-foreground focus:border-primary focus:outline-none">
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img src={heroImg} alt="Wedding celebration" className="h-full w-full object-cover" width={1920} height={1280} />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/30" />
      </div>
      <div className="container relative mx-auto grid gap-10 px-4 py-20 lg:grid-cols-2 lg:py-32">
        <div className="text-white">
          <div className="mb-5 flex items-center gap-2 text-lg font-semibold">
            <Heart className="h-5 w-5 text-primary" />
            <span className="text-primary">Welcome</span>
            <span className="text-white">To MatriLab</span>
          </div>
          <h1 className="font-display text-4xl italic leading-tight text-primary md:text-6xl">
            Find Your Perfect Life Partner With Us
          </h1>
          <button className="mt-8 rounded-md bg-gradient-brand px-7 py-3 text-sm font-semibold text-primary-foreground shadow-card transition hover:scale-105">
            Success Stories
          </button>
        </div>

        <div className="rounded-2xl bg-card p-6 shadow-card md:p-8">
          <h2 className="mb-6 text-center font-display text-3xl font-bold text-gradient-brand">Find Your Partner</h2>
          <div className="space-y-5">
            <Select label="Country" options={["Select One", "United States", "United Kingdom", "India", "Canada", "Australia"]} />
            <div className="grid gap-5 sm:grid-cols-2">
              <input placeholder="City" className="rounded-md border border-border bg-card px-4 py-3 text-sm focus:border-primary focus:outline-none" />
              <input placeholder="Profession" className="rounded-md border border-border bg-card px-4 py-3 text-sm focus:border-primary focus:outline-none" />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <Select label="Marital Status" options={["Select One", "Single", "Married", "Divorced", "Widow"]} />
              <Select label="Looking For" options={["Select One", "Bridegroom", "Bride"]} />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <Select label="Smoking Habits" options={["Select One", "Smoker", "Non-smoker"]} />
              <Select label="Drinking Status" options={["Select One", "Drunker", "Non-drunker"]} />
            </div>
            <button className="w-full rounded-md bg-gradient-brand py-3 text-sm font-semibold text-primary-foreground shadow-card transition hover:opacity-90">
              Search
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionHeading({ kicker, title, desc }: { kicker?: string; title: string; desc?: string }) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center">
      {kicker && <div className="mb-2 flex items-center justify-center gap-2 text-sm font-semibold text-primary"><Heart className="h-4 w-4 fill-current" />{kicker}<Heart className="h-4 w-4 fill-current" /></div>}
      <h2 className="font-display text-3xl font-bold text-ink md:text-4xl">{title}</h2>
      {desc && <p className="mt-3 text-muted-foreground">{desc}</p>}
    </div>
  );
}

function About() {
  const points = [
    { label: "Contact genuine\nprofiles", icon: IdCard },
    { label: "Find perfect match\nquite easily", icon: MessageSquareText },
    { label: "100% security for data\nand Profile", icon: Mail },
    { label: "Trusted Matrimonial\nagency in the world", icon: ShieldCheck },
  ];
  return (
    <section className="py-24">
      <div className="container mx-auto grid items-center gap-14 px-4 lg:grid-cols-[1.1fr_1fr]">
        <div className="relative overflow-visible">
          <div className="relative mx-auto aspect-square w-[340px] overflow-hidden rounded-full bg-brand-soft shadow-soft sm:w-[420px] lg:mx-0 lg:w-[560px] lg:-translate-x-20">
            <img src={aboutImg} alt="About MatriLab" className="h-full w-full object-cover" width={900} height={900} loading="lazy" />
            <button
              type="button"
              aria-label="Play video"
              className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-card transition hover:scale-105"
            >
              <Play className="ml-0.5 h-7 w-7 fill-current" />
            </button>
          </div>
        </div>

        <div className="lg:pl-4">
          <h2 className="font-display text-4xl font-bold text-ink md:text-5xl">About Us</h2>
          <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
            Matrilab is a trusted marriage platform dedicated to helping individuals find their perfect life partners. We offer tailored matrimonial packages, a growing community of verified members, and inspiring success stories. We aim to connect hearts and build lifelong relationships with a seamless and secure matchmaking experience.
          </p>

          <div className="mt-10 grid gap-y-10 sm:grid-cols-2 sm:gap-x-10">
            {points.map((p) => (
              <div key={p.label} className="flex items-start gap-4">
                <div className="mt-1 flex h-10 w-10 items-center justify-center rounded-md bg-brand-soft text-primary">
                  <p.icon className="h-5 w-5" />
                </div>
                <div className="whitespace-pre-line font-display text-lg font-semibold leading-snug text-ink">
                  {p.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Packages() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="font-display text-4xl font-bold text-ink md:text-5xl">Matrimonial Package</h2>
          <p className="mt-3 text-muted-foreground">
            Every user have their own package. Anyone can upgrade package or buy package through online payment system.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {packages.map((p) => (
            <div key={p.name} className="overflow-hidden rounded-lg border border-border bg-card shadow-soft">
              <div className="package-head bg-primary px-6 py-5 text-center text-xl font-semibold text-primary-foreground">
                {p.name}
              </div>
              <div className="px-8 pb-8 pt-10 text-center">
                <div className="font-display text-4xl font-bold text-primary">${p.price}</div>
                <ul className="mt-8 space-y-5 text-left text-sm text-muted-foreground">
                  {[
                    `Duration (${p.duration})`,
                    `Contact View (${p.contact})`,
                    `Interest Express (${p.interest})`,
                    `Image Upload (${p.image})`,
                  ].map((t) => (
                    <li key={t} className="flex items-center gap-3 border-b border-border/70 pb-4 last:border-b-0 last:pb-0">
                      <CheckCircle2 className="h-4 w-4 text-primary" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
                <button className="mt-8 rounded-md bg-primary px-7 py-2.5 text-sm font-semibold text-primary-foreground shadow-soft transition hover:opacity-90">
                  Buy Now
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <button className="rounded-md bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground shadow-soft transition hover:opacity-90">
            See More
          </button>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section
      className="relative py-24 text-white"
      style={{
        backgroundImage:
          "url(https://script.viserlab.com/matrilab/assets/images/frontend/how_it_work/66dedb21c015d1725881121.jpg)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-black/65" />
      <div className="container relative mx-auto px-4">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <h2 className="font-display text-4xl font-bold md:text-5xl">How It Work</h2>
          <p className="mt-4 text-white/80">
            This platform helps you find your dream partner through a simple step-by-step process. Whether you're looking
            for a life partner or want to become one, follow our recommended steps to make the perfect match.
          </p>
        </div>

        <div className="grid gap-10 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.n} className="flex items-start gap-6">
              <div className="relative flex h-20 w-20 flex-none items-center justify-center rounded-full border-2 border-dashed border-primary bg-white text-primary">
                <span className="absolute -left-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
                  {s.n}
                </span>
                <s.icon className="h-9 w-9" />
              </div>
              <div className="pt-2">
                <h3 className="font-display text-2xl font-bold">{s.title}</h3>
                <p className="mt-2 text-white/80">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function StoryCard({ name, excerpt }: { name: string; excerpt: string }) {
  const initials = name.split(/\s|&|and/i).filter(Boolean).slice(0, 2).map(s => s[0]).join("");
  return (
    <div className="group overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition hover:-translate-y-1 hover:shadow-card">
      <div className="flex aspect-[4/3] items-center justify-center bg-gradient-brand text-5xl font-bold text-primary-foreground">
        {initials}
      </div>
      <div className="p-5">
        <h4 className="font-display text-lg font-semibold text-ink group-hover:text-primary">{name}</h4>
        <p className="mt-2 text-sm text-muted-foreground">{excerpt}</p>
      </div>
    </div>
  );
}

function Stories() {
  const tiles: Array<
    | { type: "image"; src: string; alt: string }
    | { type: "text"; title: string; text: string }
  > = [
    { type: "image", src: heroImg, alt: "Success story 1" },
    { type: "text", title: "Ava & Daniel", text: "After a painful divorce, Elina had almost given up on love. She was he...." },
    { type: "image", src: aboutImg, alt: "Success story 2" },
    { type: "image", src: heroImg, alt: "Success story 3" },
    { type: "image", src: aboutImg, alt: "Success story 4" },
    { type: "image", src: heroImg, alt: "Success story 5" },
    { type: "image", src: aboutImg, alt: "Success story 6" },
    { type: "image", src: heroImg, alt: "Success story 7" },
  ];
  return (
    <section className="bg-ink py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="font-display text-4xl font-bold text-white md:text-5xl">Success Stories</h2>
          <p className="mt-3 text-white/60">
            Our successfull stories are too verse. These are awesome, romantic, like a dream.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tiles.map((t, idx) => {
            if (t.type === "text") {
              return (
                <div
                  key={`t-${idx}`}
                  className="flex aspect-[4/3] items-center justify-center border border-white/10 bg-primary/90 px-6 text-center"
                >
                  <div className="max-w-xs">
                    <div className="font-display text-2xl font-bold text-white">{t.title}</div>
                    <div className="mt-3 text-white/90">{t.text}</div>
                  </div>
                </div>
              );
            }
            return (
              <div key={`i-${idx}`} className="aspect-[4/3] overflow-hidden border border-white/10 bg-black/20">
                <img src={t.src} alt={t.alt} className="h-full w-full object-cover" loading="lazy" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const [active] = useState(0);
  return (
    <section className="bg-brand-soft/40 py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <h2 className="font-display text-4xl font-bold text-ink md:text-5xl">Testimonials</h2>
          <p className="mt-4 text-muted-foreground">
            Real stories, real love: Hear from our happy couples who found their perfect match through Matrilab. See how
            our platform helped them fulfill their dreams.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {testimonials.map((t) => (
            <div key={t.name} className="relative rounded-xl border border-border bg-card px-8 pb-7 pt-12 shadow-soft">
              <div className="absolute -top-8 left-8 h-16 w-16 overflow-hidden rounded-full bg-white shadow-soft dash-ring">
                <img src={t.img} alt={t.name} className="h-full w-full object-cover" loading="lazy" />
              </div>

              <p className="text-[15px] leading-7 text-muted-foreground">{t.text}</p>
              <div className="my-6 h-px bg-border" />

              <div className="flex items-end justify-between gap-4">
                <div>
                  <div className="font-display text-xl font-bold text-ink">{t.name}</div>
                  <div className="text-sm text-muted-foreground">{t.role}</div>
                </div>
                <div className="flex items-center gap-1 text-[#f39c12]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className={`h-4 w-4 ${i < t.stars ? "fill-current" : ""}`} />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex items-center justify-center gap-2">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className={`h-2.5 w-2.5 rounded-full ${i === active ? "bg-primary" : "bg-black/70"}`} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="bg-brand-soft/40 py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <h2 className="font-display text-4xl font-bold text-ink md:text-5xl">Frequently Asked Question</h2>
          <p className="mt-3 text-muted-foreground">
            Explore our FAQ section to help guide you through the process of using Matrilab effectively.
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="overflow-hidden rounded-md border border-border bg-card shadow-soft">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-semibold text-ink">{f.q}</span>
                  <span className="flex h-8 w-8 flex-none items-center justify-center text-muted-foreground">
                    {isOpen ? <Minus className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
                  </span>
                </button>
                {isOpen && <div className="px-6 pb-6 text-sm leading-relaxed text-muted-foreground">{f.a}</div>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="bg-primary py-14 text-white">
      <div className="container mx-auto grid gap-8 px-4 md:grid-cols-4">
        {[
          { value: "5,870", label: "Latest Profile", icon: UserRound },
          { value: "3,069", label: "Successful Stories", icon: Check },
          { value: "3,945", label: "Happy Users", icon: Smile },
          { value: "4,890", label: "Our Achievement", icon: Users },
        ].map((s) => (
          <div key={s.label} className="flex items-center justify-center gap-6">
            <div className="flex h-18 w-18 items-center justify-center rounded-full border-2 border-dashed border-white/90">
              <s.icon className="h-9 w-9" />
            </div>
            <div>
              <div className="font-display text-5xl font-bold leading-none">{s.value}</div>
              <div className="mt-2 text-base font-semibold opacity-95">{s.label}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#202838] text-white/80">
      <div className="container mx-auto grid gap-10 px-4 py-16 md:grid-cols-4">
        <div>
          <h4 className="font-display text-2xl font-bold text-white">About Us</h4>
          <div className="mt-2 h-1 w-8 bg-primary" />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/70">
            Our platform is designed to be flexible for both men and women. In today’s world, you can confidently choose
            your partner and feel comfortable at every step.
          </p>
        </div>

        <div>
          <h4 className="font-display text-2xl font-bold text-white">Quick Links</h4>
          <div className="mt-2 h-1 w-8 bg-primary" />
          <ul className="mt-6 space-y-4 text-sm">
            {["Home", "Stories", "Contact"].map((l) => (
              <li key={l} className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-primary" />
                <a href="#" className="text-white/75 hover:text-white">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-2xl font-bold text-white">Policies</h4>
          <div className="mt-2 h-1 w-8 bg-primary" />
          <ul className="mt-6 space-y-4 text-sm">
            {["Privacy Policy", "Terms of Service", "Purchase Policy"].map((l) => (
              <li key={l} className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-primary" />
                <a href="#" className="text-white/75 hover:text-white">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-2xl font-bold text-white">Contact Us</h4>
          <div className="mt-2 h-1 w-8 bg-primary" />
          <ul className="mt-6 space-y-4 text-sm text-white/75">
            <li className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-white/80" /> + (001) 001 001
            </li>
            <li className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-white/80" /> test@site.com
            </li>
            <li className="flex items-center gap-3">
              <MapPin className="h-4 w-4 text-white/80" /> 4517 Washington Ave. Kentucky
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-6 text-center text-sm text-white/80">
          Copyright © {new Date().getFullYear()}. All Rights Reserved By <span className="text-primary">MatriLab</span>
        </div>
      </div>

      <button
        type="button"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white shadow-card transition hover:opacity-90"
      >
        <ChevronUp className="h-5 w-5" />
      </button>
    </footer>
  );
}

function CookieBanner() {
  const [show, setShow] = useState(true);
  if (!show) return null;
  return (
    <div className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-3xl rounded-2xl border border-border bg-card p-5 shadow-card md:left-auto md:right-6">
      <p className="text-sm text-muted-foreground">
        We may use cookies or any other tracking technologies when you visit our website, including any other media form, mobile website, or mobile application related or connected to help customize the Site and improve your experience. <a href="#" className="text-primary underline">learn more</a>
      </p>
      <div className="mt-3 flex justify-end gap-2">
        <button onClick={() => setShow(false)} className="rounded-md border border-border px-4 py-1.5 text-xs">Decline</button>
        <button onClick={() => setShow(false)} className="rounded-md bg-gradient-brand px-4 py-1.5 text-xs font-semibold text-primary-foreground">Accept</button>
      </div>
    </div>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <TopBar />
      <Header />
      <main>
        <Hero />
        <About />
        <Packages />
        <HowItWorks />
        <Stories />
        <Testimonials />
        <Faq />
        <Stats />
      </main>
      <Footer />
      <CookieBanner />
    </div>
  );
}
