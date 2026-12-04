import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  BrowserRouter,
  Link,
  NavLink,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import {
  Menu,
  X,
  ChevronDown,
  ChevronUp,
  Check,
  Download,
  MessageCircle,
  Phone,
  Mail,
  Leaf,
  Utensils,
  Sparkles,
  Heart,
  CheckCircle,
  Plus,
  Minus,
} from "lucide-react";
import {
  site,
  images,
  photo,
  services,
  menuCategories,
  menuItems,
  packages,
  gallery,
  galleryCategories,
} from "./config/site";
import "./styles.css";
import { Turnstile } from "./Turnstile";

const links = [
  ["/", "Home"],
  ["/about", "About Us"],
  ["/services", "Our Services"],
  ["/menus", "Menus"],
  ["/packages", "Catering Packages"],
  ["/gallery", "Gallery"],
  ["/contact", "Contact Us"],
];
const generalMessage =
  "Hello EC Event Catering, I would like to enquire about your catering services. Please assist me with more information and a quotation.";
function whatsapp(message = generalMessage) {
  const number = site.whatsapp.replace(/\D/g, "");
  return number
    ? `https://wa.me/${number}?text=${encodeURIComponent(message)}`
    : null;
}
function WhatsApp({
  message,
  children = "Enquire on WhatsApp",
  floating = false,
}: {
  message?: string;
  children?: React.ReactNode;
  floating?: boolean;
}) {
  const url = whatsapp(message);
  return url ? (
    <a
      className={floating ? "whatsapp-float" : "text-link"}
      href={url}
      target="_blank"
      rel="noopener noreferrer"
    >
      <MessageCircle size={20} />
      {children}
    </a>
  ) : null;
}
function Picture({
  id,
  alt,
  className = "",
  eager = false,
}: {
  id: string;
  alt: string;
  className?: string;
  eager?: boolean;
}) {
  return (
    <img
      className={className}
      src={photo(id)}
      srcSet={`${photo(id, 600)} 600w, ${photo(id, 1000)} 1000w, ${photo(id, 1800)} 1800w`}
      sizes="(max-width: 700px) 100vw, 65vw"
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      onError={(e) => {
        e.currentTarget.classList.add("image-unavailable");
        e.currentTarget.alt = "Photograph temporarily unavailable";
      }}
    />
  );
}
function Brand() {
  return (
    <Link className="brand" to="/" aria-label="EC Event Catering home">
      <span className="monogram">
        EC
        <span />
      </span>
      <span className="brand-name">
        EVENT CATERING
        <small>EXCEPTIONAL FOOD. EXTRAORDINARY EXPERIENCES.</small>
      </span>
    </Link>
  );
}
function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => {
    setOpen(false);
  }, [location]);
  return (
    <header>
      <div className="nav-shell">
        <Brand />
        <button
          className="mobile-toggle"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="main-nav"
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          id="main-nav"
          className={open ? "nav-open" : ""}
          aria-label="Main navigation"
        >
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === "/"}>
              {label}
            </NavLink>
          ))}
          <WhatsApp />
          <Link className="button small gold" to="/quote">
            Request a Quote
          </Link>
        </nav>
      </div>
    </header>
  );
}
function Footer() {
  return (
    <footer>
      <div className="footer-main container">
        <div>
          <Brand />
          <p>
            Exceptional food.
            <br />
            Extraordinary experiences.
          </p>
          <p className="small-copy">
            Thoughtful catering for the moments
            <br />
            that bring us together.
          </p>
        </div>
        <div>
          <h3>Explore</h3>
          {links.slice(1, 5).map(([url, label]) => (
            <Link key={url} to={url}>
              {label}
            </Link>
          ))}
        </div>
        <div>
          <h3>Your occasion</h3>
          <Link to="/services#weddings">Weddings</Link>
          <Link to="/services#corporate">Corporate events</Link>
          <Link to="/services#private-parties">Private celebrations</Link>
          <Link to="/gallery">Gallery</Link>
        </div>
        <div>
          <h3>Let’s plan something special</h3>
          <Link className="button gold" to="/quote">
            Request a Quote
          </Link>
          <Link to="/contact">Get in touch</Link>
          {site.email && <a href={`mailto:${site.email}`}>{site.email}</a>}
          <WhatsApp />
        </div>
      </div>
      <div className="footer-bottom container">
        <span>© {new Date().getFullYear()} EC Event Catering</span>
        <span>
          Stock photography for inspiration. Company event photographs to
          follow.
        </span>
        <Link to="/privacy">Privacy</Link>
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          Back to top <ChevronUp size={14} />
        </button>
      </div>
    </footer>
  );
}
function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="eyebrow">
      <span />
      {children}
    </p>
  );
}
function PageIntro({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description: string;
}) {
  return (
    <section className="page-intro">
      <div className="container">
        <Eyebrow>{label}</Eyebrow>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  );
}
function Cta() {
  return (
    <section className="cta">
      <div className="container">
        <Eyebrow>A BEAUTIFUL OCCASION STARTS HERE</Eyebrow>
        <h2>
          Let’s make your next event
          <br />
          <em>deliciously memorable.</em>
        </h2>
        <p>
          Tell us about your occasion and let EC Event Catering create a
          catering experience your guests will remember.
        </p>
        <Link className="button gold" to="/quote">
          Request a Quote
        </Link>
      </div>
      <span className="cta-mark" aria-hidden="true">
        EC
      </span>
    </section>
  );
}
function ServiceCards({ all = false }: { all?: boolean }) {
  return (
    <div className="service-grid">
      {services.slice(0, all ? 6 : 3).map((s, i) => (
        <article className="service-card" key={s.slug}>
          <Link to={`/services#${s.slug}`} tabIndex={-1} aria-hidden="true">
            <Picture id={s.image} alt={s.title + " inspiration"} />
          </Link>
          <div className="service-content">
            <span className="card-kicker">
              {
                [
                  "THE DAY YOU’LL ALWAYS REMEMBER",
                  "HOSPITALITY THAT MEANS BUSINESS",
                  "CELEBRATE YOUR WAY",
                  "A TABLE FOR EVERYONE",
                  "MOMENTS WORTH CELEBRATING",
                  "A BEAUTIFUL CHANGE OF SCENERY",
                ][i]
              }
            </span>
            <h3>{s.title}</h3>
            <p>{s.short}</p>
            <div className="card-links">
              <Link className="text-link" to={`/services#${s.slug}`}>
                Explore Service
              </Link>
              <Link
                className="quote-link"
                to={`/quote?service=${encodeURIComponent(s.title)}`}
              >
                Request a Quote
              </Link>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
function Home() {
  return (
    <>
      <section className="hero">
        <Picture
          id={images.hero}
          alt="Elegant candlelit event tables with flowers, glassware and warm ambient lighting — stock inspiration"
          eager
        />
        <div className="hero-shade" />
        <div className="hero-inner container">
          <Eyebrow>CRAFTED WITH CARE. SERVED WITH HEART.</Eyebrow>
          <h1>
            Exceptional Catering.
            <br />
            <em>Extraordinary</em>
            <br />
            Experiences.
          </h1>
          <p>
            From intimate celebrations to grand occasions, EC Event Catering
            brings exceptional food, elegant presentation and professional
            service to every event.
          </p>
          <div className="button-row">
            <Link className="button gold" to="/services">
              Explore Our Services
            </Link>
            <Link className="button outline-light" to="/quote">
              Request a Quote
            </Link>
          </div>
        </div>
        <div className="hero-bottom container">
          <span>BEAUTIFUL FOOD. THOUGHTFUL HOSPITALITY.</span>
          <a href="#welcome">
            DISCOVER THE EXPERIENCE <ChevronDown size={17} />
          </a>
        </div>
      </section>
      <div className="occasion-strip">
        <span>Weddings</span>
        <i>✧</i>
        <span>Corporate Events</span>
        <i>✧</i>
        <span>Private Celebrations</span>
        <i>✧</i>
        <span>Extraordinary Occasions</span>
      </div>
      <section id="welcome" className="welcome container section">
        <div className="welcome-images">
          <Picture
            id={images.food}
            alt="A generous spread of beautifully presented food — stock inspiration"
          />
          <div className="welcome-inset">
            <Picture
              id={images.starters}
              alt="Colourful fresh seasonal salad — stock inspiration"
            />
          </div>
          <span className="image-label">GOOD FOOD. BEAUTIFUL MOMENTS.</span>
        </div>
        <div className="welcome-copy">
          <Eyebrow>WELCOME TO EC EVENT CATERING</Eyebrow>
          <h2>
            Great food brings
            <br />
            <em>people together.</em>
          </h2>
          <p>
            At EC Event Catering, we believe that great food brings people
            together. We combine quality food, thoughtful presentation and
            professional service to create memorable catering experiences for
            every occasion.
          </p>
          <p>
            From the first welcome to the final bite, it’s the thoughtful
            details that make an occasion feel special.
          </p>
          <Link className="text-link" to="/about">
            Discover Our Story
          </Link>
          <div className="welcome-signature">
            A taste of something extraordinary.
          </div>
        </div>
      </section>
      <section className="services-section section">
        <div className="container">
          <div className="section-heading">
            <div>
              <Eyebrow>CATERING FOR EVERY OCCASION</Eyebrow>
              <h2>
                Your occasion.
                <br />
                <em>Our thoughtful touch.</em>
              </h2>
            </div>
            <div>
              <p>
                However you choose to celebrate, let’s make it a moment worth
                savouring.
              </p>
              <Link className="text-link" to="/services">
                Explore All Services
              </Link>
            </div>
          </div>
          <ServiceCards all />
        </div>
      </section>
      <section className="signature">
        <div className="signature-image">
          <Picture
            id={images.wedding}
            alt="Refined dining table styled with flowers and glassware — stock inspiration"
          />
        </div>
        <div className="signature-copy">
          <Eyebrow>THE EC EXPERIENCE</Eyebrow>
          <h2>
            More than a meal.
            <br />
            <em>
              A memory in
              <br />{" "}
              the making.
            </em>
          </h2>
          <p>
            Beautiful food presentation. An elegantly arranged table. A warm
            welcome. Every detail contributes to the way your guests experience
            your celebration.
          </p>
          <div className="signature-points">
            <span>
              <Sparkles size={19} />
              Elegant presentation
            </span>
            <span>
              <Utensils size={19} />
              Thoughtfully arranged buffets
            </span>
            <span>
              <Heart size={19} />
              Professional, attentive service
            </span>
          </div>
          <Link className="text-link light" to="/about">
            The Art of Our Hospitality
          </Link>
        </div>
      </section>
      <section className="section container">
        <div className="section-heading">
          <div>
            <Eyebrow>A LITTLE INSPIRATION FOR YOUR TABLE</Eyebrow>
            <h2>
              Flavours to <em>celebrate.</em>
            </h2>
          </div>
          <Link className="text-link" to="/menus">
            View Our Menus
          </Link>
        </div>
        <div className="menu-preview">
          {[
            {
              title: "An inviting beginning",
              cat: "Starters",
              id: images.starters,
            },
            {
              title: "The main occasion",
              cat: "Main Courses",
              id: images.mains,
            },
            { title: "A sweet ending", cat: "Desserts", id: images.desserts },
          ].map((x) => (
            <Link
              key={x.cat}
              to={`/menus?category=${encodeURIComponent(x.cat)}`}
            >
              <Picture id={x.id} alt={x.cat + " inspiration"} />
              <span>{x.cat}</span>
              <h3>{x.title}</h3>
            </Link>
          ))}
        </div>
        <p className="disclosure">
          Menu imagery and ideas are illustrative. Final offerings and
          availability are confirmed with your proposal.
        </p>
      </section>
      <section className="why section">
        <div className="container">
          <Eyebrow>IT’S ALL IN THE DETAILS</Eyebrow>
          <h2>
            A considered approach.
            <br />
            <em>An exceptional occasion.</em>
          </h2>
          <div className="values-grid">
            {[
              [
                Leaf,
                "Quality ingredients",
                "A thoughtful approach to the food at your table.",
              ],
              [
                Utensils,
                "Delicious food",
                "Food is at the heart of every gathering.",
              ],
              [
                Sparkles,
                "Elegant presentation",
                "Beautiful details that complement your occasion.",
              ],
              [
                Heart,
                "Professional service",
                "Hospitality with your guests in mind.",
              ],
            ].map(([Icon, title, desc]) => {
              const I = Icon as typeof Leaf;
              return (
                <div key={String(title)}>
                  <I size={26} strokeWidth={1.2} />
                  <h3>{String(title)}</h3>
                  <p>{String(desc)}</p>
                </div>
              );
            })}
          </div>
          <p className="values-note">
            Flexible catering solutions · Attention to detail · Customer
            satisfaction
          </p>
        </div>
      </section>
      <section className="section gallery-preview">
        <div className="container section-heading">
          <div>
            <Eyebrow>GATHER. CELEBRATE. SAVOUR.</Eyebrow>
            <h2>
              A little <em>visual inspiration.</em>
            </h2>
          </div>
          <Link className="text-link" to="/gallery">
            Explore the Gallery
          </Link>
        </div>
        <div className="gallery-ribbon">
          {[images.wedding, images.food, images.desserts, images.outdoor].map(
            (id, i) => (
              <Link to="/gallery" key={id}>
                <Picture
                  id={id}
                  alt={
                    [
                      "Wedding table",
                      "Catering spread",
                      "Dessert",
                      "Outdoor celebration",
                    ][i] + " — stock inspiration"
                  }
                />
              </Link>
            ),
          )}
        </div>
        <p className="disclosure">
          A collection of stock photography, selected to inspire your occasion.
        </p>
      </section>
      <Cta />
    </>
  );
}
function About() {
  return (
    <>
      <PageIntro
        label="OUR PHILOSOPHY"
        title="Hospitality, from the heart."
        description="Exceptional food. Thoughtful presentation. The pleasure of bringing people together."
      />
      <section className="container section split">
        <Picture
          id={images.food}
          alt="A welcoming table of shared food — stock inspiration"
        />
        <div>
          <Eyebrow>WELCOME TO EC EVENT CATERING</Eyebrow>
          <h2>
            Every gathering
            <br />
            <em>has a story.</em>
          </h2>
          <p>
            EC Event Catering specialises in professional catering for
            celebrations, private occasions and corporate functions. We believe
            the food, the setting and the service should come together to make
            each occasion feel considered.
          </p>
          <p>
            Our catering philosophy is simple: quality food, beautiful
            presentation and professional hospitality, shaped around the people
            at your table.
          </p>
          <Link className="button burgundy" to="/quote">
            Tell Us About Your Occasion
          </Link>
        </div>
      </section>
      <section className="cream section">
        <div className="container mission-grid">
          <article>
            <Eyebrow>OUR MISSION</Eyebrow>
            <h2>
              Make every
              <br />
              <em>occasion memorable.</em>
            </h2>
            <p>
              To deliver exceptional catering experiences through quality food,
              elegant presentation and professional service, making every
              occasion memorable.
            </p>
          </article>
          <article>
            <Eyebrow>OUR VISION</Eyebrow>
            <h2>
              A passion for
              <br />
              <em>culinary excellence.</em>
            </h2>
            <p>
              To become a preferred catering brand recognised for culinary
              excellence, outstanding service and unforgettable event
              experiences.
            </p>
          </article>
        </div>
      </section>
      <section className="container section">
        <Eyebrow>WHAT GUIDES US</Eyebrow>
        <h2>
          Our values, <em>at the table.</em>
        </h2>
        <div className="pillars">
          {[
            "Excellence",
            "Quality",
            "Professionalism",
            "Creativity",
            "Reliability",
            "Customer Satisfaction",
          ].map((x) => (
            <div key={x}>
              <Check size={20} />
              <h3>{x}</h3>
            </div>
          ))}
        </div>
        <p>
          We approach each enquiry by listening: understanding your occasion,
          discussing your requirements and paying attention to food quality,
          presentation and the guest experience.
        </p>
      </section>
      <Cta />
    </>
  );
}
function Services() {
  const location = useLocation();
  useEffect(() => {
    if (location.hash)
      setTimeout(
        () =>
          document
            .getElementById(location.hash.slice(1))
            ?.scrollIntoView({ block: "start" }),
        80,
      );
  }, [location]);
  return (
    <>
      <PageIntro
        label="OUR SERVICES"
        title="For every reason to gather."
        description="From wedding receptions to business occasions, explore catering shaped around your event."
      />
      <div className="service-jump container">
        {services.map((s) => (
          <a href={"#" + s.slug} key={s.slug}>
            {s.title}
          </a>
        ))}
      </div>
      {services.map((s, i) => (
        <section
          id={s.slug}
          key={s.slug}
          className={"section " + (i % 2 ? "cream" : "")}
        >
          <div className={"container split " + (i % 2 ? "reverse" : "")}>
            <Picture id={s.image} alt={s.title + " — stock inspiration"} />
            <div>
              <Eyebrow>YOUR OCCASION, THOUGHTFULLY CATERED</Eyebrow>
              <h2>{s.title}</h2>
              <p>{s.description}</p>
              <ul className="check-list">
                {s.details.map((d) => (
                  <li key={d}>
                    <Check size={16} />
                    {d}
                  </li>
                ))}
              </ul>
              <p className="small-copy">
                Formats, menus and service arrangements are agreed in your
                individual proposal.
              </p>
              <Link
                className="button burgundy"
                to={`/quote?service=${encodeURIComponent(s.title)}`}
              >
                Request a Quote
              </Link>
              <WhatsApp
                message={`Hello EC Event Catering, I would like to enquire about ${s.title}.`}
              />
            </div>
          </div>
        </section>
      ))}
      {site.additionalServices.length > 0 && (
        <section className="section container">
          <h2>The finishing touches</h2>
          {site.additionalServices.map((s) => (
            <p key={s}>{s}</p>
          ))}
        </section>
      )}
      <Cta />
    </>
  );
}
function Menus() {
  const [params] = useState(new URLSearchParams(location.search));
  const [category, setCategory] = useState(params.get("category") || "All");
  return (
    <>
      <PageIntro
        label="MENU INSPIRATION"
        title="A celebration of flavour."
        description="Discover ideas for your event, from the first little bite to a beautifully sweet finale."
      />
      <section className="container section compact-top">
        <div className="notice">
          <Leaf size={21} />
          <p>
            <strong>Ideas for your table</strong> These are example menu
            concepts, not confirmed offerings. Dishes, prices, availability and
            dietary suitability will be agreed in your catering proposal.
          </p>
        </div>
        <div
          className="filters"
          role="group"
          aria-label="Filter menu categories"
        >
          {["All", ...menuCategories].map((c) => (
            <button
              key={c}
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="menu-grid">
          {menuItems
            .filter(
              (x) =>
                x.visible && (category === "All" || x.category === category),
            )
            .map((x) => (
              <article className="menu-item" key={x.name}>
                <Picture
                  id={x.image}
                  alt={`${x.category} inspiration — illustrative stock photograph`}
                />
                <div>
                  <span className="card-kicker">
                    {x.category} ·{" "}
                    {x.availability === "example"
                      ? "EXAMPLE IDEA"
                      : x.availability}
                  </span>
                  <h2>{x.name}</h2>
                  <p>{x.description}</p>
                  {x.price && <p>{x.price}</p>}
                  {(x.dietary?.length || 0) > 0 && (
                    <p>{x.dietary?.join(" · ")}</p>
                  )}
                  <Link
                    className="text-link"
                    to={`/quote?menu=${encodeURIComponent(x.name)}`}
                  >
                    Discuss This Menu
                  </Link>
                  <WhatsApp
                    message={`Hello EC Event Catering, I would like to discuss ${x.category.toLowerCase()} ideas for my event.`}
                  />
                </div>
              </article>
            ))}
        </div>
      </section>
      <Cta />
    </>
  );
}
function Packages() {
  const [expanded, setExpanded] = useState<string | null>(null);
  return (
    <>
      <PageIntro
        label="CATERING PACKAGES"
        title="Your event. Your experience."
        description="Explore a starting point for your occasion, then let’s discuss a proposal that feels right for you."
      />
      <section className="container section compact-top">
        <div className="notice">
          <Utensils size={22} />
          <p>
            Package categories below are planning placeholders. Guest ranges,
            dishes, service inclusions and pricing are confirmed in a
            personalised quotation.
          </p>
        </div>
        <div className="package-grid">
          {packages.map((p, i) => (
            <article
              className={"package " + (i === 3 ? "featured" : "")}
              key={p.name}
            >
              <span className="card-kicker">
                {p.confirmed ? "CATERING PACKAGE" : "TAILORED TO YOUR OCCASION"}
              </span>
              <h2>{p.name}</h2>
              <p>{p.description}</p>
              <div className="package-price">
                {p.price || "Price on request"}
              </div>
              <p className="small-copy">
                {p.guestRange || "Guest numbers to be discussed"}
              </p>
              <button
                className="package-details"
                aria-expanded={expanded === p.name}
                onClick={() => setExpanded(expanded === p.name ? null : p.name)}
              >
                Package details
                {expanded === p.name ? <Minus size={18} /> : <Plus size={18} />}
              </button>
              {expanded === p.name && (
                <div className="package-detail-copy">
                  <p>
                    {p.food.length
                      ? p.food.join(", ")
                      : "Menu: to be confirmed."}
                  </p>
                  <p>
                    {p.inclusions.length
                      ? p.inclusions.join(", ")
                      : "Service inclusions: to be confirmed."}
                  </p>
                  <p>
                    {p.extras.length
                      ? p.extras.join(", ")
                      : "Optional extras: discuss with your enquiry."}
                  </p>
                </div>
              )}
              <Link
                className={"button " + (i === 3 ? "gold" : "outline-dark")}
                to={`/quote?package=${encodeURIComponent(p.name)}`}
              >
                Request a Quote
              </Link>
              <WhatsApp
                message={`Hello EC Event Catering, I would like to discuss the ${p.name} package category.`}
              />
            </article>
          ))}
        </div>
      </section>
      <section className="custom-package container section">
        <Eyebrow>MADE AROUND YOU</Eyebrow>
        <h2>
          Something different <em>in mind?</em>
        </h2>
        <p>
          Every event is unique. Contact EC Event Catering to discuss your
          requirements and receive a customised catering proposal.
        </p>
        <Link className="button burgundy" to="/quote?package=Custom%20Catering">
          Let’s Create Your Proposal
        </Link>
      </section>
    </>
  );
}
function Gallery() {
  const [category, setCategory] = useState("All");
  const [active, setActive] = useState<number | null>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const filtered = gallery.filter(
    (x) => category === "All" || x.category === category,
  );
  function close() {
    setActive(null);
    opener.current?.focus();
  }
  useEffect(() => {
    if (active === null) return;
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    function key(e: KeyboardEvent) {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight")
        setActive((n) => (n === null ? null : (n + 1) % filtered.length));
      if (e.key === "ArrowLeft")
        setActive((n) =>
          n === null ? null : (n + filtered.length - 1) % filtered.length,
        );
      if (e.key === "Tab") {
        const buttons =
          document.querySelectorAll<HTMLButtonElement>(".lightbox button");
        const first = buttons[0],
          last = buttons[buttons.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }
    document.addEventListener("keydown", key);
    return () => {
      document.body.style.overflow = old;
      document.removeEventListener("keydown", key);
    };
  }, [active, filtered.length]);
  return (
    <>
      <PageIntro
        label="THE INSPIRATION GALLERY"
        title="A feast for the senses."
        description="Beautiful food, elegant tables and occasions to remember. Find inspiration for your own celebration."
      />
      <section className="container section compact-top">
        <p className="notice">
          This is a curated stock inspiration gallery. These photographs do not
          depict verified EC Event Catering events.
        </p>
        <div className="filters" role="group" aria-label="Filter gallery">
          {["All", ...galleryCategories].map((c) => (
            <button
              key={c}
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="masonry">
          {filtered.map((x, i) => (
            <button
              key={x.category}
              aria-label={`View ${x.category} photograph`}
              onClick={(e) => {
                opener.current = e.currentTarget;
                setActive(i);
              }}
            >
              <Picture id={x.image} alt={x.alt} />
              <span>
                {x.category}
                <Plus size={20} />
              </span>
            </button>
          ))}
        </div>
      </section>
      {active !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Inspiration photograph"
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <button
            className="close-lightbox"
            ref={closeRef}
            onClick={close}
            aria-label="Close photograph"
          >
            <X />
          </button>
          <img
            src={photo(filtered[active].image, 1800)}
            alt={filtered[active].alt}
          />
          <div className="lightbox-caption">
            <button
              onClick={() =>
                setActive((active + filtered.length - 1) % filtered.length)
              }
            >
              Previous
            </button>
            <p>
              {filtered[active].category}
              <small>
                Stock inspiration · {active + 1} / {filtered.length}
              </small>
            </p>
            <button onClick={() => setActive((active + 1) % filtered.length)}>
              Next
            </button>
          </div>
        </div>
      )}
      <Cta />
    </>
  );
}

const fieldLabels: Record<string, string> = {
  name: "Full name",
  company: "Company name",
  phone: "Phone number",
  whatsapp: "WhatsApp number",
  email: "Email address",
  eventType: "Event type",
  date: "Event date",
  location: "Event location",
  venue: "Venue name",
  guests: "Estimated number of guests",
  time: "Event start time",
  service: "Catering service required",
  menu: "Menu preferences",
  dietary: "Dietary requirements",
  instructions: "Special instructions",
  additional: "Additional services required",
  budget: "Estimated budget",
  package: "Package interest",
};
function Quote({ contact = false }: { contact?: boolean }) {
  const params = new URLSearchParams(location.search);
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const [summary, setSummary] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const started = useRef(Date.now());
  function collect() {
    const form = formRef.current!;
    if (!form.reportValidity()) return null;
    const data = new FormData(form);
    if (data.get("website") || Date.now() - started.current < 2000) {
      setStatus("Please review your details and try again.");
      return null;
    }
    const obj = Object.fromEntries(data.entries());
    const text = Object.entries(fieldLabels)
      .filter(([key]) => obj[key])
      .map(([key, label]) => `${label}: ${obj[key]}`)
      .join("\n");
    return {
      obj,
      text: `Hello EC Event Catering, I would like to request ${contact ? "more information" : "a catering quotation"}.\n\n${text}`,
    };
  }
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const result = collect();
    if (!result) return;
    setSummary(result.text);
    if (!site.quoteEndpoint) {
      setStatus(
        "Your enquiry summary is ready. It has not been sent. Online delivery is awaiting business configuration; download your summary to keep your details.",
      );
      return;
    }
    setBusy(true);
    setStatus("Submitting your enquiry…");
    try {
      const response = await fetch(site.quoteEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...result.obj,
          consent: true,
          startedAt: started.current,
        }),
      });
      const body = await response.json();
      if (!response.ok || body.delivered !== true)
        throw new Error("Delivery not confirmed");
      setStatus(
        "Your enquiry has been accepted for delivery. Thank you for sharing your event details.",
      );
      setSummary("");
      formRef.current?.reset();
    } catch {
      setStatus(
        "We could not confirm delivery. Please keep your enquiry summary and try again or use a configured contact channel.",
      );
    } finally {
      setBusy(false);
      window.turnstile?.reset();
    }
  }
  function download() {
    const url = URL.createObjectURL(
      new Blob([summary], { type: "text/plain;charset=utf-8" }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = "EC-catering-enquiry.txt";
    a.click();
    URL.revokeObjectURL(url);
  }
  function viaWhatsApp() {
    const result = collect();
    if (result) {
      const url = whatsapp(result.text);
      if (url) window.open(url, "_blank", "noopener,noreferrer");
    }
  }
  function input(
    name: string,
    type = "text",
    required = false,
    options?: string[],
  ) {
    return (
      <label key={name}>
        {fieldLabels[name]}
        {required ? " *" : <span className="optional"> (optional)</span>}
        {options ? (
          <select
            name={name}
            required={required}
            defaultValue={name === "service" ? params.get("service") || "" : ""}
          >
            <option value="">Select an option</option>
            {options.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        ) : (
          <input
            name={name}
            type={type}
            minLength={type === "tel" ? 7 : undefined}
            required={required}
            maxLength={type === "number" ? undefined : 300}
            min={
              type === "date"
                ? new Date().toLocaleDateString("en-CA")
                : type === "number"
                  ? 1
                  : undefined
            }
            max={type === "number" ? 100000 : undefined}
            autoComplete={
              (
                {
                  name: "name",
                  email: "email",
                  phone: "tel",
                  company: "organization",
                } as Record<string, string>
              )[name]
            }
            defaultValue={
              name === "package" ? params.get("package") || "" : undefined
            }
          />
        )}
      </label>
    );
  }
  return (
    <>
      <PageIntro
        label={contact ? "GET IN TOUCH" : "LET’S PLAN YOUR OCCASION"}
        title={
          contact
            ? "A conversation starts here."
            : "Something extraordinary starts here."
        }
        description={
          contact
            ? "Share your idea, ask a question or start planning a celebration."
            : "Tell us a little about your event. We’ll use these details to help shape your catering proposal."
        }
      />
      <section className="container section quote-layout compact-top">
        <aside>
          <Eyebrow>
            {contact
              ? "CONTACT EC EVENT CATERING"
              : "YOUR OCCASION, OUR ATTENTION"}
          </Eyebrow>
          <h2>
            Let’s bring your
            <br />
            <em>vision to the table.</em>
          </h2>
          <p>
            Every event is unique. Share what you have in mind, from your
            preferred menu to the details that matter most.
          </p>
          <div className="contact-details">
            {site.phone && (
              <a href={`tel:${site.phone}`}>
                <Phone size={19} />
                {site.phone}
              </a>
            )}
            {site.email && (
              <a href={`mailto:${site.email}`}>
                <Mail size={19} />
                {site.email}
              </a>
            )}
            <WhatsApp />
            {site.address && <p>{site.address}</p>}
            {site.hours && <p>{site.hours}</p>}
            {site.social.map((s) => (
              <a
                href={s.url}
                key={s.name}
                target="_blank"
                rel="noopener noreferrer"
              >
                {s.name}
              </a>
            ))}
            {!site.phone && !site.email && !site.whatsapp && (
              <p className="configuration-note">
                Direct contact details will be published once confirmed by the
                business.
              </p>
            )}
          </div>
          {contact && !site.address && (
            <div className="map-placeholder">
              <span>LOCATION</span>
              <p>Business location and map to be added once confirmed.</p>
            </div>
          )}
          <Picture
            id={images.wedding}
            alt="Elegant table details — stock inspiration"
          />
        </aside>
        <form ref={formRef} onSubmit={submit} className="quote-form">
          <p className="small-copy">Fields marked * are required.</p>
          <fieldset>
            <legend>Your details</legend>
            <div className="form-grid">
              {input("name", "text", true)}
              {input("company")}
              {input("phone", "tel", true)}
              {input("whatsapp", "tel")}
              {input("email", "email", true)}
            </div>
          </fieldset>
          {!contact && (
            <fieldset>
              <legend>The occasion</legend>
              <div className="form-grid">
                {input("eventType", "text", true, [
                  "Wedding",
                  "Corporate function",
                  "Birthday",
                  "Private party",
                  "Outdoor event",
                  "Special celebration",
                  "Other",
                ])}
                {input("date", "date", true)}
                {input("location", "text", true)}
                {input("venue")}
                {input("guests", "number", true)}
                {input("time", "time", true)}
                {input("service", "text", true, [
                  ...services.map((s) => s.title),
                  "Custom Catering",
                ])}
                {input("package")}
              </div>
            </fieldset>
          )}
          <fieldset>
            <legend>
              {contact ? "How can we help?" : "The finishing touches"}
            </legend>
            {!contact && (
              <>
                <label>
                  Menu preferences (optional)
                  <textarea
                    name="menu"
                    maxLength={3000}
                    defaultValue={params.get("menu") || ""}
                    placeholder="Share the flavours or style you have in mind."
                  />
                </label>
                <div className="form-grid">
                  <label>
                    Dietary requirements (optional)
                    <textarea
                      name="dietary"
                      maxLength={2000}
                      placeholder="Please include any allergies for discussion."
                    />
                  </label>
                  <label>
                    Additional services required (optional)
                    <textarea
                      name="additional"
                      maxLength={2000}
                      placeholder="Tell us what you’d like to discuss."
                    />
                  </label>
                </div>
              </>
            )}
            <label>
              {contact ? "Your message *" : "Special instructions (optional)"}
              <textarea
                name="instructions"
                required={contact}
                maxLength={4000}
                placeholder="A little more about your occasion…"
              />
            </label>
            {!contact && (
              <label>
                Estimated budget{" "}
                {site.currency ? `(${site.currency})` : "and currency"}{" "}
                (optional)
                <input
                  name="budget"
                  maxLength={100}
                  placeholder={
                    site.currency
                      ? "Your estimated budget"
                      : "Amount and preferred currency"
                  }
                />
              </label>
            )}
          </fieldset>
          <div className="honeypot" aria-hidden="true">
            <label>
              Leave this empty
              <input name="website" tabIndex={-1} autoComplete="off" />
            </label>
          </div>
          <label className="consent">
            <input type="checkbox" name="consent" required />{" "}
            <span>
              I consent to EC Event Catering using these details to respond to
              my enquiry. <Link to="/privacy">Privacy notice</Link> *
            </span>
          </label>
          <p className="small-copy">
            {site.quoteEndpoint
              ? "Your details are submitted securely to our enquiry service."
              : "Online delivery is not yet configured. You can prepare and download your enquiry; no details are sent from this form."}
          </p>
          <Turnstile />
          <div className="button-row">
            <button className="button burgundy" type="submit" disabled={busy}>
              {busy
                ? "Submitting…"
                : site.quoteEndpoint
                  ? "Submit Enquiry"
                  : "Prepare My Enquiry"}
            </button>
            {site.whatsapp && (
              <button
                className="button outline-dark"
                type="button"
                onClick={viaWhatsApp}
              >
                <MessageCircle size={18} />
                Send via WhatsApp
              </button>
            )}
          </div>
          {status && (
            <div className="form-status" role="status">
              <CheckCircle size={22} />
              <div>
                <p>{status}</p>
                {summary && (
                  <button
                    type="button"
                    className="text-link"
                    onClick={download}
                  >
                    <Download size={16} />
                    Download Enquiry Summary
                  </button>
                )}
              </div>
            </div>
          )}
        </form>
      </section>
    </>
  );
}
function Privacy() {
  return (
    <>
      <PageIntro
        label="PRIVACY NOTICE"
        title="Your enquiry, handled with care."
        description="How this website handles the information you choose to share."
      />
      <article className="container section legal">
        <h2>Information you provide</h2>
        <p>
          The enquiry form requests contact information and event details so EC
          Event Catering can respond to catering enquiries. Please share only
          information relevant to your request. Avoid sensitive personal or
          medical details; discuss dietary requirements directly when necessary.
        </p>
        <h2>Form delivery</h2>
        <p>
          {site.quoteEndpoint
            ? "When you submit the form, your information is sent to the configured enquiry service."
            : "Online form delivery is currently unconfigured. Form information stays in this browser’s memory and is not submitted. Downloading an enquiry creates a text file on your device."}{" "}
          WhatsApp enquiries open WhatsApp with the details you choose to
          include. You decide whether to send the message there.
        </p>
        <h2>External services</h2>
        <p>
          Fonts are loaded from Google Fonts and illustrative photography from
          Unsplash. These services receive technical request information such as
          your IP address. WhatsApp and external social links are governed by
          their providers’ privacy policies. This website does not currently use
          analytics or marketing cookies.
        </p>
        <h2>Retention and privacy enquiries</h2>
        <p>
          Business retention periods and a privacy contact must be confirmed
          before online enquiry delivery is enabled. Please use published
          business contact channels for questions or requests about information
          already shared.
        </p>
      </article>
    </>
  );
}
const pageMeta: Record<string, [string, string]> = {
  "/": [
    "Exceptional Catering. Extraordinary Experiences.",
    "Professional catering for weddings, corporate functions and private celebrations. Explore the EC Event Catering experience.",
  ],
  "/about": [
    "About Us",
    "Discover the catering philosophy, mission and values of EC Event Catering.",
  ],
  "/services": [
    "Our Catering Services",
    "Explore wedding, corporate, buffet, private party and outdoor catering enquiries.",
  ],
  "/menus": [
    "Menu Inspiration",
    "Explore illustrative catering menu ideas and discuss your event menu with EC Event Catering.",
  ],
  "/packages": [
    "Catering Packages",
    "Discuss an individual catering proposal for intimate occasions, celebrations and corporate events.",
  ],
  "/gallery": [
    "Inspiration Gallery",
    "Explore a curated stock inspiration gallery of food presentation and elegant event settings.",
  ],
  "/quote": [
    "Request a Quote",
    "Share your event details and prepare an EC Event Catering quotation enquiry.",
  ],
  "/contact": [
    "Contact Us",
    "Start a conversation with EC Event Catering about your next event.",
  ],
  "/privacy": [
    "Privacy Notice",
    "Learn how EC Event Catering enquiry information is handled.",
  ],
};
function PageEffects() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
    const routePath = pathname.replace(/\/+$/, "") || "/";
    const [title, description] = pageMeta[routePath] || [
      "Page not found",
      "Find your way back to EC Event Catering.",
    ];
    document.title = `${title} | EC Event Catering`;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", description);
    if (site.url) {
      let canonical = document.querySelector<HTMLLinkElement>(
        'link[rel="canonical"]',
      );
      if (!canonical) {
        canonical = document.createElement("link");
        canonical.rel = "canonical";
        document.head.appendChild(canonical);
      }
      canonical.href = site.url + routePath;
    }
    document.getElementById("main-content")?.focus({ preventScroll: true });
  }, [pathname, hash]);
  return null;
}
function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, "")}>
      <PageEffects />
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/menus" element={<Menus />} />
          <Route path="/packages" element={<Packages />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/quote" element={<Quote key="quote" />} />
          <Route path="/contact" element={<Quote key="contact" contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route
            path="*"
            element={
              <section className="container section">
                <h1>A little off the menu.</h1>
                <p>This page could not be found.</p>
                <Link className="button burgundy" to="/">
                  Return Home
                </Link>
              </section>
            }
          />
        </Routes>
      </main>
      <Footer />
      <WhatsApp floating>
        <span className="sr-only">Enquire on WhatsApp</span>
      </WhatsApp>
    </BrowserRouter>
  );
}
createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
