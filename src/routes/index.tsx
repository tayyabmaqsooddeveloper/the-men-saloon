import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Scissors,
  MapPin,
  Phone,
  Menu,
  X,
  Check,
  Sparkles,
  ShieldCheck,
  Armchair,
  Award,
  MessageCircle,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Crown,
  Clock,
} from "lucide-react";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import interior from "@/assets/salon-interior.asset.json";
import haircut from "@/assets/salon-haircut.asset.json";
import { whatsappAppointmentUrl } from "@/lib/appointment";

type Service = {
  name: string;
  category: "Hair" | "Beard" | "Skin" | "Packages";
  price: number;
  duration: string;
  description: string;
  image: string;
  featured?: boolean;
};

const SALON_PHONE = "+923333582960";
const SALON_PHONE_DISPLAY = "0333 3582960";
const WHATSAPP_URL = "https://wa.me/923333582960";
const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Block+7+Street+2+Shahzad+Sweets+Khanewal+Pakistan";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "BarberShop",
  name: "The Men's Saloon",
  image: "/images/logo.png",
  telephone: SALON_PHONE,
  priceRange: "PKR 300 - PKR 3,000",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Block #7, Street #2, Near Shahzad Sweets",
    addressLocality: "Khanewal",
    addressRegion: "Punjab",
    addressCountry: "PK",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "10:00",
      closes: "22:00",
    },
  ],
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Men's Saloon | Premium Grooming in Khanewal" },
      {
        name: "description",
        content:
          "Discover refined haircuts, beard styling, facials and complete grooming at The Men's Saloon, Khanewal. Request your appointment on WhatsApp.",
      },
      { property: "og:title", content: "The Men's Saloon — Look Good. Feel Confident." },
      {
        property: "og:description",
        content: "A premium grooming experience for modern gentlemen in Khanewal, Pakistan.",
      },
      { property: "og:image", content: "/images/logo.png" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "/images/logo.png" },
    ],
  }),
  component: Salon,
});

const services: Service[] = [
  {
    name: "Haircut",
    category: "Hair",
    price: 500,
    duration: "30 min",
    description: "A fresh cut, tailored to your style. Precision in every detail.",
    image: haircut.url,
  },
  {
    name: "Premium Haircut",
    category: "Hair",
    price: 800,
    duration: "45 min",
    description: "An elevated cut with expert consultation and a polished finish.",
    image: haircut.url,
    featured: true,
  },
  {
    name: "Beard Styling",
    category: "Beard",
    price: 400,
    duration: "25 min",
    description: "Clean lines. Perfect shape. A beard that makes a statement.",
    image: "/images/salon-beard.jpg",
  },
  {
    name: "Facial",
    category: "Skin",
    price: 1500,
    duration: "45 min",
    description: "Refresh and rejuvenate with a deep-cleansing facial experience.",
    image: "/images/salon-facial.jpg",
  },
  {
    name: "Hair Styling",
    category: "Hair",
    price: 500,
    duration: "25 min",
    description: "Texture, volume and a look made for your next occasion.",
    image: "/images/salon-styling.jpg",
  },
  {
    name: "Beard Trimming",
    category: "Beard",
    price: 300,
    duration: "20 min",
    description: "A careful trim for a neat, effortlessly sharp everyday look.",
    image: "/images/salon-beard.jpg",
  },
  {
    name: "Hair Wash",
    category: "Hair",
    price: 300,
    duration: "15 min",
    description: "A refreshing cleanse with quality products and a relaxed finish.",
    image: interior.url,
  },
  {
    name: "Skin Care",
    category: "Skin",
    price: 1200,
    duration: "40 min",
    description: "Personalised care for healthy, refreshed and confident skin.",
    image: "/images/salon-facial.jpg",
  },
  {
    name: "Hair Color",
    category: "Hair",
    price: 2000,
    duration: "60 min",
    description: "Rich colour and natural coverage, thoughtfully applied.",
    image: "/images/salon-styling.jpg",
  },
  {
    name: "Hair Treatment",
    category: "Hair",
    price: 1500,
    duration: "45 min",
    description: "Nourishing care to restore softness, strength and shine.",
    image: "/images/salon-tools.jpg",
  },
  {
    name: "Complete Grooming Package",
    category: "Packages",
    price: 3000,
    duration: "90 min",
    description: "Your complete head-to-toe refresh. The gentleman’s essential.",
    image: interior.url,
    featured: true,
  },
];

const galleryImages = [
  { url: haircut.url, label: "The precision cut" },
  { url: interior.url, label: "A space to unwind" },
  { url: "/images/salon-beard.jpg", label: "Perfectly defined" },
  { url: "/images/salon-tools.jpg", label: "Tools of the craft" },
  { url: "/images/salon-facial.jpg", label: "Warm towel facial spa" },
  { url: "/images/salon-styling.jpg", label: "Executive finishing" },
];

const categories = ["All Services", "Hair", "Beard", "Skin", "Packages"] as const;

const nav = [
  ["Home", "home"],
  ["About Us", "about"],
  ["Services", "services"],
  ["Gallery", "gallery"],
  ["Reviews", "reviews"],
  ["Contact", "contact"],
] as const;

const highlights = [
  {
    icon: Scissors,
    title: "Expert Craftsmanship",
    text: "Professional barbers with an eye for detail and a passion for the perfect finish.",
  },
  {
    icon: Sparkles,
    title: "Premium, Every Time",
    text: "Quality products and modern styling techniques. Nothing but the best for you.",
  },
  {
    icon: Armchair,
    title: "Comfort Meets Style",
    text: "A clean, welcoming space designed to let you sit back and enjoy your time.",
  },
  {
    icon: ShieldCheck,
    title: "Confidence, Delivered",
    text: "Personal attention, hygienic sterilized tools and a look you’ll feel great in.",
  },
];

const reviews = [
  {
    name: "Ahmed K.",
    initials: "AK",
    text: "Exactly the haircut I wanted. The attention to detail and the relaxed atmosphere make the whole experience feel premium.",
    tag: "Haircut & Styling",
  },
  {
    name: "Hassan R.",
    initials: "HR",
    text: "A sharp beard, a fresh cut and great service. You can tell they really care about getting your look right.",
    tag: "Beard Styling",
  },
  {
    name: "Usman A.",
    initials: "UA",
    text: "Clean, comfortable and professional. A perfect place to take a break and walk out looking your best.",
    tag: "Complete Grooming",
  },
];

function BrandLogo({ className }: { className: string }) {
  return (
    <a className="brand" href="#home" aria-label="The Men's Saloon home">
      <img src="/images/logo.png" alt="The Men's Saloon" className={className} />
    </a>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="eyebrow">
      <span />
      {children}
    </div>
  );
}

function Salon() {
  const [menu, setMenu] = useState(false);
  const [category, setCategory] = useState<string>("All Services");
  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState("");
  const [ready, setReady] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [notice, setNotice] = useState("");
  const [chatUrl, setChatUrl] = useState("");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const todayIso = new Date().toISOString().split("T")[0];

  useEffect(() => {
    setReady(true);
  }, []);

  useEffect(() => {
    if (!menu) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenu(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menu]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 860) setMenu(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
      let current = "home";
      for (const [, id] of nav) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 160) {
          current = id;
        }
      }
      setActiveSection(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % galleryImages.length));
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + galleryImages.length) % galleryImages.length,
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex]);

  const filtered = services.filter((s) => category === "All Services" || s.category === category);
  const shown = expanded || category !== "All Services" ? filtered : filtered.slice(0, 4);
  const selectedService = services.find((s) => s.name === selected);
  const activeLightbox = lightboxIndex === null ? null : galleryImages[lightboxIndex];

  function countForCategory(item: string) {
    if (item === "All Services") return services.length;
    return services.filter((s) => s.category === item).length;
  }

  function book(service: string) {
    setSelected(service);
    setNotice("");
    document.getElementById("appointment")?.scrollIntoView({ behavior: "smooth" });
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selected) {
      setNotice("Please select a service to continue.");
      return;
    }
    const data = new FormData(event.currentTarget);
    const url = whatsappAppointmentUrl({
      name: String(data.get("name")).trim(),
      phone: String(data.get("phone")).trim(),
      service: selected,
      date: String(data.get("date")),
      time: String(data.get("time")),
      message: String(data.get("message")).trim(),
    });
    setChatUrl(url);
    setNotice("Your details are ready! Send the message in WhatsApp to request confirmation.");
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <div data-testid={ready ? "salon-ready" : "salon-loading"}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <header className={`header ${scrolled ? "scrolled" : ""}`}>
        <div className="nav-wrap">
          <BrandLogo className="brand-logo" />
          <nav aria-label="Main navigation">
            {nav.map(([label, id]) => (
              <a key={id} href={`#${id}`} className={activeSection === id ? "active" : ""}>
                {label}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            <a className="nav-phone" href={`tel:${SALON_PHONE}`}>
              <Phone size={14} />
              {SALON_PHONE_DISPLAY}
            </a>
            <a href="#appointment" className="button nav-book">
              Book Now <ArrowUpRight size={14} />
            </a>
          </div>
          <button
            className="mobile-toggle"
            aria-label={menu ? "Close menu" : "Open menu"}
            aria-expanded={menu}
            aria-controls="mobile-drawer"
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <div
        className={`mobile-backdrop ${menu ? "open" : ""}`}
        aria-hidden={!menu}
        onClick={() => setMenu(false)}
      />
      <aside
        id="mobile-drawer"
        className={`mobile-drawer ${menu ? "open" : ""}`}
        aria-label="Mobile navigation"
        aria-hidden={!menu}
      >
        <div className="drawer-header">
          <a
            href="#home"
            className="drawer-brand"
            aria-label="The Men's Saloon home"
            onClick={() => setMenu(false)}
          >
            <img src="/images/logo.png" alt="The Men's Saloon" />
          </a>
          <button className="drawer-close" aria-label="Close menu" onClick={() => setMenu(false)}>
            <X size={20} />
          </button>
        </div>

        <nav className="drawer-links" aria-label="Mobile menu links">
          {nav.map(([label, id]) => (
            <a
              key={id}
              href={`#${id}`}
              className={activeSection === id ? "active" : ""}
              onClick={() => setMenu(false)}
            >
              <span>{label}</span>
              <ArrowUpRight size={15} />
            </a>
          ))}
        </nav>

        <div className="drawer-footer">
          <div className="drawer-info">
            <Clock size={14} />
            <span>Open Daily · 10:00 AM – 10:00 PM</span>
          </div>
          <a className="drawer-info" href={`tel:${SALON_PHONE}`}>
            <Phone size={14} />
            <span>{SALON_PHONE_DISPLAY}</span>
          </a>
          <a href="#appointment" className="button drawer-cta" onClick={() => setMenu(false)}>
            <Scissors size={15} /> Book Appointment <ArrowUpRight size={15} />
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="button outline drawer-cta"
            onClick={() => setMenu(false)}
          >
            <MessageCircle size={15} /> Chat on WhatsApp
          </a>
        </div>
      </aside>

      <main>
        <section className="hero" id="home">
          <img
            className="hero-photo"
            src={interior.url}
            alt="Warm brass lighting and leather barber chairs in The Men's Saloon"
            fetchPriority="high"
          />
          <div className="hero-shade" />
          <div className="container hero-layout">
            <div className="hero-content">
              <Eyebrow>Khanewal’s Premium Grooming Destination</Eyebrow>
              <h1>
                Look Good.
                <br />
                <span>Feel Confident.</span>
              </h1>
              <p>
                A refined grooming experience crafted for modern gentlemen — precision haircuts,
                sharp beard styling, and elevated care.
              </p>
              <div className="hero-actions">
                <a className="button" href="#appointment">
                  <Scissors size={16} /> Book an Appointment <ArrowUpRight size={16} />
                </a>
                <a className="button outline" href="#services">
                  Explore Services <ArrowRight size={16} />
                </a>
              </div>
              <div className="hero-rating">
                <div className="avatar-stack">
                  <span>AK</span>
                  <span>HR</span>
                  <span>UA</span>
                </div>
                <div>
                  <div className="stars">★★★★★</div>
                  <small>Style. Precision. Confidence.</small>
                </div>
                <div className="rating-divider" />
                <div className="hero-location">
                  <MapPin size={17} />
                  <span>
                    Made for gentlemen.
                    <br />
                    <strong>Block #7, Khanewal.</strong>
                  </span>
                </div>
              </div>
            </div>

            <aside className="hero-crest-card" aria-label="Salon quick info">
              <img
                src="/images/logo.png"
                alt="The Men's Saloon gold emblem"
                className="hero-crest-logo"
              />
              <div className="hero-crest-meta">
                <div>
                  <Clock size={14} />
                  <span>
                    <small>Open Daily</small>
                    <strong>10 AM – 10 PM</strong>
                  </span>
                </div>
                <div>
                  <Phone size={14} />
                  <span>
                    <small>Appointments</small>
                    <strong>{SALON_PHONE_DISPLAY}</strong>
                  </span>
                </div>
              </div>
            </aside>
          </div>
          <a href="#about" className="scroll-cue">
            <span>SCROLL TO DISCOVER</span>
            <ChevronDown size={17} />
          </a>
          <div className="hero-side">A CUT ABOVE THE REST</div>
        </section>

        <div className="signature-strip">
          <span>
            <Scissors /> PRECISION CUTS
          </span>
          <i>✦</i>
          <span>
            <Crown /> PREMIUM EXPERIENCE
          </span>
          <i>✦</i>
          <span>
            <Sparkles /> MODERN STYLE
          </span>
          <i>✦</i>
          <span>
            <Award /> TIMELESS CONFIDENCE
          </span>
        </div>

        <section className="section about container" id="about">
          <div className="about-photo">
            <img
              loading="lazy"
              src={haircut.url}
              alt="Precision haircut and beard grooming at The Men's Saloon"
            />
            <div className="image-frame" />
            <div className="photo-badge">
              <Scissors />
              <span>
                More than a haircut.
                <br />
                <strong>A signature experience.</strong>
              </span>
            </div>
            <div className="image-label">CRAFTED WITH CARE. FINISHED WITH CONFIDENCE.</div>
          </div>
          <div className="about-copy">
            <Eyebrow>The Gentleman’s Choice</Eyebrow>
            <h2>
              Welcome to
              <br />
              The Men’s <em>Saloon.</em>
            </h2>
            <p className="lead">Where style, confidence and quality come together.</p>
            <p>
              We believe great grooming is more than looking sharp — it’s feeling like your best
              self. At The Men’s Saloon, we bring a refined grooming experience to the heart of
              Khanewal.
            </p>
            <p>
              From modern haircuts to perfectly shaped beards, every detail is handled with care.
              Expert hands, quality products and a comfortable space. Your style, elevated.
            </p>
            <div className="about-stats">
              <div>
                <strong>{services.length}+</strong>
                <span>Signature Services</span>
              </div>
              <div>
                <strong>100%</strong>
                <span>Sterilized Tools</span>
              </div>
              <div>
                <strong>7 Days</strong>
                <span>Open Weekly</span>
              </div>
            </div>
            <div className="about-points">
              <span>
                <Check /> Professional barbers
              </span>
              <span>
                <Check /> Personalised attention
              </span>
              <span>
                <Check /> Premium products
              </span>
              <span>
                <Check /> A relaxed environment
              </span>
            </div>
            <a className="text-link" href="#services">
              Discover your next look <ArrowUpRight size={16} />
            </a>
          </div>
        </section>

        <section className="section services-section" id="services">
          <div className="container">
            <div className="section-heading">
              <div>
                <Eyebrow>Expert Hands. Exceptional Style.</Eyebrow>
                <h2>
                  Grooming, <em>refined.</em>
                </h2>
              </div>
              <p>
                From everyday essentials to a complete transformation. Find the service that fits
                your style and book directly on WhatsApp.
              </p>
            </div>
            <div className="service-tabs" aria-label="Service categories">
              {categories.map((item) => (
                <button
                  key={item}
                  aria-pressed={category === item}
                  className={category === item ? "selected" : ""}
                  onClick={() => setCategory(item)}
                >
                  {item}
                  <small>{countForCategory(item)}</small>
                </button>
              ))}
            </div>
            <div className="service-grid">
              {shown.map((service) => (
                <article className="service-card" key={service.name}>
                  <div className="service-image">
                    <img
                      loading="lazy"
                      src={service.image}
                      alt={`${service.name} grooming service`}
                    />
                    {service.featured && <span className="popular">SIGNATURE SERVICE</span>}
                    <span className="service-duration">
                      <Clock size={11} />
                      {service.duration}
                    </span>
                    <span className="service-icon">
                      <Scissors size={16} />
                    </span>
                  </div>
                  <div className="service-copy">
                    <h3>{service.name}</h3>
                    <p>{service.description}</p>
                    <div className="service-bottom">
                      <span>
                        <small>FROM</small> PKR {service.price.toLocaleString("en-PK")}
                      </span>
                      <button
                        onClick={() => book(service.name)}
                        aria-label={`Book ${service.name}`}
                      >
                        Book Now <ArrowUpRight size={14} />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <div className="services-end">
              <small>Illustrative prices. Please confirm current rates with the saloon.</small>
              {category === "All Services" && (
                <button className="button outline" onClick={() => setExpanded(!expanded)}>
                  {expanded ? "Show Signature Services" : `View All ${services.length} Services`}{" "}
                  <ArrowRight size={15} />
                </button>
              )}
            </div>
          </div>
        </section>

        <section className="section why container">
          <div className="center-heading">
            <Eyebrow>The Difference Is In The Details</Eyebrow>
            <h2>
              Not just a saloon.
              <br />
              <em>Your grooming destination.</em>
            </h2>
          </div>
          <div className="why-grid">
            {highlights.map(({ icon: Icon, title, text }) => (
              <div className="why-item" key={title}>
                <div className="why-icon">
                  <Icon size={24} strokeWidth={1.4} />
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="section gallery-section" id="gallery">
          <div className="container">
            <div className="section-heading">
              <div>
                <Eyebrow>A Glimpse Of The Experience</Eyebrow>
                <h2>
                  Style speaks <em>for itself.</em>
                </h2>
              </div>
              <p>
                Fresh cuts. Fine details. A space that feels different. Click any photo to explore
                our curated grooming lookbook.
              </p>
            </div>
            <div className="gallery-grid">
              {galleryImages.map((image, i) => (
                <button
                  key={image.label}
                  className={`gallery-image gallery-${i}`}
                  aria-label={`View ${image.label}`}
                  onClick={() => setLightboxIndex(i)}
                >
                  <img loading="lazy" src={image.url} alt={image.label} />
                  <span>
                    {image.label}
                    <ArrowUpRight size={17} />
                  </span>
                </button>
              ))}
            </div>
            <p className="gallery-note">
              Curated grooming inspiration · Photography is illustrative of the experience.
            </p>
          </div>
        </section>

        <section className="section reviews container" id="reviews">
          <div className="center-heading">
            <Eyebrow>Good Style. Great Words.</Eyebrow>
            <h2>
              Gentlemen <em>approve.</em>
            </h2>
            <p>A preview of the kind of experience we aim to deliver on every visit.</p>
          </div>
          <div className="review-grid">
            {reviews.map((review) => (
              <article key={review.name} className="review-card">
                <div>
                  <div className="stars">★★★★★</div>
                  <p>“{review.text}”</p>
                </div>
                <div className="review-person">
                  <span>{review.initials}</span>
                  <div>
                    <strong>{review.name}</strong>
                    <small>{review.tag}</small>
                  </div>
                  <span className="quote-mark">”</span>
                </div>
              </article>
            ))}
          </div>
          <p className="sample-note">Sample testimonials for design preview.</p>
        </section>

        <section className="section booking-section" id="appointment">
          <div className="container booking-layout">
            <div className="booking-copy">
              <Eyebrow>Your Next Great Look Starts Here</Eyebrow>
              <h2>
                Make time
                <br />
                for <em>yourself.</em>
              </h2>
              <p>
                A fresh look is just a message away. Tell us what you need, pick your preferred
                time, and we’ll take it from there.
              </p>
              <div className="booking-step">
                <span>01</span>
                <div>
                  <h3>Choose your service</h3>
                  <p>A quick trim or the complete grooming experience.</p>
                </div>
              </div>
              <div className="booking-step">
                <span>02</span>
                <div>
                  <h3>Pick your preferred time</h3>
                  <p>Let us know the day and hour that suits you best.</p>
                </div>
              </div>
              <div className="booking-step">
                <span>03</span>
                <div>
                  <h3>Confirm on WhatsApp</h3>
                  <p>Send your pre-filled request. We’ll reply with confirmation.</p>
                </div>
              </div>
              <a className="booking-phone" href={`tel:${SALON_PHONE}`}>
                <Phone size={20} />
                <div>
                  <small>PREFER TO CALL?</small>
                  <strong>{SALON_PHONE_DISPLAY}</strong>
                </div>
                <ArrowUpRight size={18} />
              </a>
            </div>

            <form className="booking-form" onSubmit={submit}>
              <div className="form-heading">
                <h3>Reserve your chair.</h3>
                <Scissors strokeWidth={1.3} />
              </div>
              <p>No sign-up. No fuss. Direct WhatsApp booking.</p>

              {selectedService && (
                <div className="booking-summary" role="status">
                  <div>
                    <small>Selected Service</small>
                    <strong>
                      {selectedService.name} · {selectedService.duration}
                    </strong>
                  </div>
                  <div className="booking-summary-price">
                    <small>Estimate</small>
                    <strong>PKR {selectedService.price.toLocaleString("en-PK")}</strong>
                  </div>
                </div>
              )}

              <div className="form-grid">
                <label>
                  Your name <span>*</span>
                  <input
                    name="name"
                    required
                    placeholder="Full name"
                    maxLength={80}
                    autoComplete="name"
                  />
                </label>
                <label>
                  WhatsApp number <span>*</span>
                  <input
                    name="phone"
                    type="tel"
                    required
                    pattern="[+]?[0-9 ]{7,20}"
                    placeholder="03XX XXXXXXX"
                    autoComplete="tel"
                  />
                </label>
                <div className="full">
                  <label id="service-label">
                    Select a service <span>*</span>
                  </label>
                  <Select value={selected} onValueChange={setSelected}>
                    <SelectTrigger aria-labelledby="service-label" className="salon-select">
                      <SelectValue placeholder="What can we do for you?" />
                    </SelectTrigger>
                    <SelectContent>
                      {services.map((s) => (
                        <SelectItem key={s.name} value={s.name}>
                          {s.name} — PKR {s.price.toLocaleString("en-PK")}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <label>
                  Preferred date <span>*</span>
                  <input type="date" name="date" min={todayIso} required />
                </label>
                <label>
                  Preferred time <span>*</span>
                  <input type="time" name="time" required />
                </label>
                <label className="full">
                  Additional message <small>(optional)</small>
                  <textarea
                    name="message"
                    placeholder="Preferred barber, style notes, or questions?"
                    rows={3}
                    maxLength={1000}
                  />
                </label>
              </div>
              <button type="submit" className="button form-submit">
                <MessageCircle size={18} /> Book Appointment on WhatsApp <ArrowUpRight size={17} />
              </button>
              {notice && (
                <p className="form-notice" role="status">
                  {notice}
                  {chatUrl && (
                    <a href={chatUrl} target="_blank" rel="noreferrer">
                      Open WhatsApp again <ArrowUpRight size={13} />
                    </a>
                  )}
                </p>
              )}
              <div className="form-note">
                <ShieldCheck size={14} /> Your appointment is confirmed only after our WhatsApp
                reply.
              </div>
            </form>
          </div>
        </section>

        <section className="section contact container" id="contact">
          <div>
            <Eyebrow>Come In. Leave Confident.</Eyebrow>
            <h2>
              Find your <em>new favourite.</em>
            </h2>
            <p>Your neighbourhood saloon. An exceptional experience.</p>
            <div className="contact-detail">
              <MapPin />
              <div>
                <h3>Visit the saloon</h3>
                <p>
                  Block #7, Street #2, Near Shahzad Sweets,
                  <br />
                  Khanewal, Punjab, Pakistan.
                </p>
              </div>
            </div>
            <div className="contact-detail">
              <Clock />
              <div>
                <h3>Opening hours</h3>
                <p>Monday – Sunday · 10:00 AM – 10:00 PM</p>
              </div>
            </div>
            <div className="contact-detail">
              <Phone />
              <div>
                <h3>Let’s talk</h3>
                <a href={`tel:${SALON_PHONE}`}>{SALON_PHONE_DISPLAY}</a>
              </div>
            </div>
            <div className="contact-actions">
              <a className="button" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                <MessageCircle size={16} /> Chat on WhatsApp
              </a>
              <a className="button outline" href={`tel:${SALON_PHONE}`}>
                <Phone size={15} /> Call Us
              </a>
            </div>
          </div>

          <a
            className="map-panel"
            href={MAPS_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="Find The Men's Saloon on Google Maps"
          >
            <div className="map-streets" />
            <div className="map-pin">
              <img
                src="/images/logo.png"
                alt="The Men's Saloon pin emblem"
                className="map-pin-logo"
              />
              <span>
                Near Shahzad Sweets
                <small>Block #7, Street #2, Khanewal</small>
              </span>
            </div>
            <div className="map-open">
              Explore on Google Maps <ArrowUpRight size={17} />
            </div>
          </a>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <BrandLogo className="footer-logo" />
            <p>
              Refined grooming. Timeless confidence.
              <br />
              For the modern gentleman in Khanewal.
            </p>
          </div>
          <div>
            <h4>EXPLORE</h4>
            <a href="#about">About Us</a>
            <a href="#services">Our Services</a>
            <a href="#gallery">Our Gallery</a>
            <a href="#appointment">Book Appointment</a>
          </div>
          <div>
            <h4>THE ESSENTIALS</h4>
            <a href="#services" onClick={() => setCategory("Hair")}>
              Haircuts & Styling
            </a>
            <a href="#services" onClick={() => setCategory("Beard")}>
              Beard Grooming
            </a>
            <a href="#services" onClick={() => setCategory("Skin")}>
              Facials & Skin Care
            </a>
            <a href="#services" onClick={() => setCategory("Packages")}>
              Grooming Packages
            </a>
          </div>
          <div>
            <h4>FIND US</h4>
            <p>
              Block #7, Street #2,
              <br />
              Near Shahzad Sweets, Khanewal.
            </p>
            <a href={`tel:${SALON_PHONE}`}>+92 333 3582960</a>
            <a className="footer-chat" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
              <MessageCircle size={15} /> Let’s connect
            </a>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} The Men’s Saloon. All rights reserved.</span>
          <span>CRAFTED FOR CONFIDENCE.</span>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>

      <a
        className="floating-chat"
        href={WHATSAPP_URL}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with The Men's Saloon on WhatsApp"
      >
        <MessageCircle size={22} />
        <span>WhatsApp Us</span>
      </a>

      {activeLightbox && lightboxIndex !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image viewer"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            autoFocus
            className="lightbox-close"
            aria-label="Close gallery image"
            onClick={() => setLightboxIndex(null)}
          >
            <X size={20} />
          </button>
          <button
            className="lightbox-nav lightbox-prev"
            aria-label="Previous image"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((lightboxIndex - 1 + galleryImages.length) % galleryImages.length);
            }}
          >
            <ChevronLeft size={22} />
          </button>
          <img
            src={activeLightbox.url}
            alt={activeLightbox.label}
            onClick={(e) => e.stopPropagation()}
          />
          <button
            className="lightbox-nav lightbox-next"
            aria-label="Next image"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((lightboxIndex + 1) % galleryImages.length);
            }}
          >
            <ChevronRight size={22} />
          </button>
          <div className="lightbox-caption" onClick={(e) => e.stopPropagation()}>
            <strong>{activeLightbox.label}</strong>
            <span>
              {lightboxIndex + 1} / {galleryImages.length}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
