import { useEffect, useMemo, useState } from "react";
import { collections, galleryImages, siteContent } from "./data/siteContent.js";

const ROUTES = [
  { path: "/", label: "Home" },
  { path: "/our-story", label: "Our story" },
  { path: "/menu", label: "The menu" },
  { path: "/our-craft", label: "Our craft" },
  { path: "/gallery", label: "Gallery" },
  { path: "/contact", label: "Contact" },
];

const PAGE_META = {
  "/": [
    "RASPURNA by Prem & Honey",
    "Discover artisanal ice cream, botanical desserts and wood-fired pizzas from RASPURNA. An art of indulgence.",
  ],
  "/our-story": [
    "Our Story | RASPURNA",
    "Discover the RASPURNA point of view: artisanal ice cream, botanical desserts and thoughtful indulgence.",
  ],
  "/menu": [
    "The Menu | RASPURNA",
    "Explore the three worlds of RASPURNA: artisanal ice cream, botanical desserts and wood-fired pizzas.",
  ],
  "/our-craft": [
    "Our Craft | RASPURNA",
    "A considered approach to dessert, detail and the moments worth savouring.",
  ],
  "/gallery": [
    "Gallery | RASPURNA",
    "A visual collection of the RASPURNA dessert world.",
  ],
  "/contact": [
    "Contact | RASPURNA",
    "Get in touch with RASPURNA by Prem & Honey for collection enquiries and conversations.",
  ],
  "/faq": [
    "Frequently Asked Questions | RASPURNA",
    "Answers to common questions about RASPURNA and how to make an enquiry.",
  ],
  "/privacy": [
    "Privacy Notice | RASPURNA",
    "Privacy information for the RASPURNA website.",
  ],
  "/terms": [
    "Website Terms | RASPURNA",
    "Terms of use for the RASPURNA website.",
  ],
};

const A = ({ href, children, className = "", onClick, ...props }) => (
  <a href={href} className={className} onClick={onClick} {...props}>
    {children}
  </a>
);

function Arrow({ diagonal = true }) {
  return diagonal ? (
    <svg viewBox="0 0 20 20" aria-hidden="true" fill="none">
      <path
        d="M4.5 15.5 15.25 4.75M6 4.75h9.25V14"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ) : (
    <svg viewBox="0 0 20 20" aria-hidden="true" fill="none">
      <path
        d="M3 10h13m-5-5 5 5-5 5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function BotanicalMark({ className = "" }) {
  return (
    <svg
      className={`botanical-mark ${className}`}
      viewBox="0 0 260 300"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M130 280V114M130 210C77 209 41 177 35 125c49 0 82 27 95 85ZM130 164C84 140 68 99 84 54c41 25 57 63 46 110ZM130 244c52-2 88-31 95-82-49 1-82 28-95 82ZM130 164c47-24 63-65 47-110-41 25-57 63-47 110Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M130 280c-5-48-22-82-50-103M130 280c6-50 24-82 53-103M130 280c-20-26-43-40-70-43M130 280c20-26 43-40 70-43"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

function useRouter() {
  const [path, setPath] = useState(
    () => window.location.pathname.replace(/\/$/, "") || "/",
  );
  useEffect(() => {
    const onPop = () =>
      setPath(window.location.pathname.replace(/\/$/, "") || "/");
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const navigate = (href) => {
    const target = new URL(href, window.location.origin);
    if (target.origin !== window.location.origin) return;
    const next = target.pathname.replace(/\/$/, "") || "/";
    if (next === path && target.hash) {
      document
        .querySelector(target.hash)
        ?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    window.history.pushState(
      {},
      "",
      `${target.pathname}${target.search}${target.hash}`,
    );
    setPath(next);
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  const linkProps = (href) => ({
    href,
    onClick: (event) => {
      if (
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      const target = event.currentTarget.getAttribute("target");
      if (target === "_blank") return;
      const url = new URL(href, window.location.origin);
      if (url.origin !== window.location.origin) return;
      event.preventDefault();
      navigate(href);
    },
  });
  return { path, navigate, linkProps };
}

function SiteLink({ href, children, router, className = "", ...props }) {
  const link = router?.linkProps ? router.linkProps(href) : { href };
  return (
    <a {...link} className={className} {...props}>
      {children}
    </a>
  );
}

function Header({ router }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 22);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => setMenuOpen(false), [router.path]);

  return (
    <header
      className={`site-header ${scrolled ? "site-header--scrolled" : ""}`}
    >
      <div className="header-inner">
        <SiteLink
          href="/"
          router={router}
          className="brand-lockup"
          aria-label="Raspurna home"
        >
          <img
            src="/images/raspurna-wordmark.png"
            alt="RASPURNA by Prem &amp; Honey"
          />
        </SiteLink>
        <button
          className={`mobile-toggle ${menuOpen ? "mobile-toggle--open" : ""}`}
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
        <nav
          className={`main-nav ${menuOpen ? "main-nav--open" : ""}`}
          aria-label="Main navigation"
        >
          {ROUTES.map((item) => (
            <SiteLink
              key={item.path}
              href={item.path}
              router={router}
              className={router.path === item.path ? "active" : ""}
              aria-current={router.path === item.path ? "page" : undefined}
            >
              {item.label}
            </SiteLink>
          ))}
          <SiteLink href="/contact" router={router} className="nav-cta">
            Make an enquiry <Arrow />
          </SiteLink>
        </nav>
      </div>
    </header>
  );
}

function Eyebrow({ children, light = false }) {
  return (
    <p className={`eyebrow ${light ? "eyebrow--light" : ""}`}>
      <span />
      {children}
    </p>
  );
}

function PageHero({
  eyebrow,
  title,
  description,
  image,
  tone = "ivory",
  compact = false,
  children,
}) {
  return (
    <section
      className={`page-hero page-hero--${tone} ${compact ? "page-hero--compact" : ""}`}
    >
      <div className="page-hero-inner container">
        <div className="page-hero-copy reveal">
          <Eyebrow light={tone === "burgundy"}>{eyebrow}</Eyebrow>
          <h1>{title}</h1>
          {description && <p>{description}</p>}
          {children}
        </div>
        {image && (
          <div className="page-hero-image reveal reveal-delay-1">
            <img src={image} alt="" fetchPriority="high" />
            <span className="image-corner-mark">✳</span>
          </div>
        )}
        <span className="page-hero-index">R / P&amp;H</span>
      </div>
    </section>
  );
}

function SectionHeading({
  eyebrow,
  title,
  text,
  align = "left",
  light = false,
}) {
  return (
    <div
      className={`section-heading section-heading--${align} ${light ? "section-heading--light" : ""} reveal`}
    >
      <Eyebrow light={light}>{eyebrow}</Eyebrow>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

function ButtonLink({ href, children, kind = "gold", router, arrow = true }) {
  return (
    <SiteLink href={href} router={router} className={`button button--${kind}`}>
      {children}
      {arrow && <Arrow />}
    </SiteLink>
  );
}

function Marquee() {
  const words = [
    "SCOOPED WITH CARE",
    "A BOTANICAL POINT OF VIEW",
    "WOOD-FIRED PIZZA",
    "MADE FOR LITTLE MOMENTS",
    "A TOUCH OF INDULGENCE",
  ];
  return (
    <div
      className="marquee"
      aria-label="Artisanal ice cream, botanical desserts and wood-fired pizzas"
    >
      <div className="marquee-track" aria-hidden="true">
        {[0, 1, 2, 3].map((loop) => (
          <div className="marquee-group" key={loop}>
            {words.map((word) => (
              <span key={`${loop}-${word}`}>
                {word}
                <i>✳</i>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function ImageCard({ src, alt, className = "" }) {
  return (
    <div className={`image-card ${className}`}>
      <img src={src} alt={alt} loading="lazy" />
      <span className="image-card-star">✳</span>
    </div>
  );
}

function CollectionCards({ router, limit }) {
  const items =
    typeof limit === "number" ? collections.slice(0, limit) : collections;
  return (
    <div className="collection-grid">
      {items.map((item, index) => (
        <article
          className={`collection-card ${item.className} reveal ${index % 2 ? "reveal-delay-1" : ""}`}
          key={item.id}
        >
          <div className="collection-image-wrap">
            <img src={item.image} alt={item.alt} loading="lazy" />
            <span className="collection-number">0{index + 1}</span>
            <span className="collection-image-cta">
              <Arrow />
            </span>
          </div>
          <div className="collection-card-copy">
            <p className="eyebrow">{item.eyebrow}</p>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <SiteLink href="/menu" router={router} className="underlined-link">
              Explore this collection <span>↗</span>
            </SiteLink>
          </div>
        </article>
      ))}
    </div>
  );
}

function HomePage({ router }) {
  return (
    <>
      <section className="home-hero" id="home">
        <div className="home-hero-texture" />
        <div className="home-hero-inner container">
          <div className="home-hero-copy reveal">
            <Eyebrow light>A LITTLE EXTRAORDINARY, EVERY DAY</Eyebrow>
            <h1>
              An art of
              <br />
              <em>indulgence.</em>
            </h1>
            <p>
              Artisanal ice cream, botanical desserts and wood-fired pizzas —
              thoughtfully brought together for moments worth savouring.
            </p>
            <div className="hero-actions">
              <ButtonLink href="/menu" router={router}>
                Explore the menu
              </ButtonLink>
              <SiteLink
                href="/our-story"
                router={router}
                className="text-link text-link--light"
              >
                Discover our story <span>↗</span>
              </SiteLink>
            </div>
            <div className="hero-signature">
              <span />
              RASPURNA <b>✳</b> BY PREM &amp; HONEY
            </div>
          </div>
          <div className="home-hero-art reveal reveal-delay-1">
            <div className="hero-photo-large">
              <img
                src="https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=1400&q=90"
                alt="Artisanal ice cream in a beautifully styled bowl"
                fetchPriority="high"
              />
            </div>
            <div className="hero-photo-small">
              <img
                src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=700&q=85"
                alt="A freshly baked pizza topped with herbs and cheese"
              />
            </div>
            <div className="hero-seal">
              <span>MADE TO BE SAVOURED</span>
              <b>✳</b>
              <span>RASPURNA · RASPURNA</span>
            </div>
            <span className="hero-vertical-note">A MOMENT OF RASPURNA</span>
          </div>
        </div>
        <div className="hero-bottom container">
          <span>ICE CREAM · BOTANICAL DESSERTS · WOOD-FIRED PIZZAS</span>
          <span>SCROLL TO DISCOVER ↓</span>
        </div>
        <span className="hero-deco hero-deco--one">✳</span>
        <span className="hero-deco hero-deco--two">✧</span>
      </section>
      <Marquee />

      <section className="home-story section-pad">
        <div className="container split-layout">
          <div className="home-story-visual reveal">
            <ImageCard
              src="https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&w=1200&q=88"
              alt="A rich ice cream dessert"
            />
            <div className="image-caption">
              <b>01</b>
              <span>THE RASPURNA EXPERIENCE</span>
            </div>
          </div>
          <div className="home-story-copy">
            <SectionHeading
              eyebrow="A WORLD OF ITS OWN"
              title={
                <>
                  A little more
                  <br />
                  <em>wonder</em> in every
                  <br />
                  moment.
                </>
              }
              text={
                siteContent.story ||
                "RASPURNA brings together artisanal ice cream, botanical desserts and wood-fired pizzas with a distinctly elegant point of view. A celebration of flavour, feeling and the simple pleasure of sharing something good."
              }
            />
            <ButtonLink href="/our-story" router={router} kind="outline">
              Meet RASPURNA
            </ButtonLink>
            <p className="signature-note">
              A thoughtful little indulgence, <em>from us to you.</em>
            </p>
          </div>
        </div>
      </section>

      <section className="home-collection section-pad">
        <div className="container">
          <div className="section-topline">
            <SectionHeading
              eyebrow="THE GOOD THINGS"
              title={
                <>
                  A collection to
                  <br />
                  <em>fall for.</em>
                </>
              }
              text="Three delicious expressions. One unmistakable RASPURNA experience."
            />
            <span className="section-side-note">
              CURATED WITH CARE <b>✳</b>
            </span>
          </div>
          <CollectionCards router={router} limit={3} />
          <div className="center-cta">
            <ButtonLink href="/menu" router={router} kind="burgundy">
              View the collection
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="home-craft">
        <div className="home-craft-copy">
          <div className="home-craft-inner reveal">
            <Eyebrow>THE BEAUTY IS IN THE DETAILS</Eyebrow>
            <h2>
              Thoughtfully
              <br />
              made. <em>Lovingly</em>
              <br />
              remembered.
            </h2>
            <p>
              We believe good food is about more than a course. It can be a
              pause, a little celebration, a reason to gather around the table —
              whether for a sweet treat or a wood-fired pizza.
            </p>
            <ButtonLink href="/our-craft" router={router} kind="burgundy">
              Discover our craft
            </ButtonLink>
            <BotanicalMark className="home-craft-botanical" />
          </div>
        </div>
        <div className="home-craft-image">
          <img
            src="https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1400&q=88"
            alt="An elegant plated dessert"
            loading="lazy"
          />
          <span>
            THE ART OF <em>slowing down</em>
          </span>
        </div>
      </section>

      <section className="home-gallery section-pad">
        <div className="container">
          <div className="section-topline">
            <SectionHeading
              eyebrow="A FEAST FOR THE EYES"
              title={
                <>
                  A moment, <em>captured.</em>
                </>
              }
              text="A visual taste of the RASPURNA world."
            />
            <SiteLink
              href="/gallery"
              router={router}
              className="underlined-link"
            >
              View the gallery <span>↗</span>
            </SiteLink>
          </div>
          <GalleryGrid router={router} preview />
        </div>
      </section>
      <ExperienceBanner router={router} />
    </>
  );
}

function StoryPage({ router }) {
  return (
    <>
      <PageHero
        eyebrow="THE RASPURNA STORY"
        title={
          <>
            A brand with
            <br />
            <em>a softer side.</em>
          </>
        }
        description={
          siteContent.story ||
          "RASPURNA is a celebration of artisanal ice cream, botanical desserts and wood-fired pizzas — a meeting of indulgence, thoughtful detail and the simple joy of sharing something lovely."
        }
        image="https://images.unsplash.com/photo-1517093157656-b9eccef91cb1?auto=format&fit=crop&w=1200&q=88"
      />
      <section className="story-manifesto section-pad">
        <div className="container manifesto-grid">
          <div className="manifesto-aside reveal">
            <span className="manifesto-number">01</span>
            <span className="vertical-label">A POINT OF VIEW</span>
            <BotanicalMark />
          </div>
          <div className="manifesto-copy reveal reveal-delay-1">
            <Eyebrow>MORE THAN A DESSERT</Eyebrow>
            <h2>
              For the moments
              <br />
              that deserve to
              <br />
              <em>linger.</em>
            </h2>
            <p>
              Some pleasures ask for nothing more than a little time. A pause
              between plans. A table shared with people you love. One last
              spoonful, simply because it feels right.
            </p>
            <p>
              That is the feeling at the heart of RASPURNA. A world that brings
              together artisanal ice cream, botanical desserts and wood-fired
              pizzas, presented with warmth, care and a quiet sense of occasion.
            </p>
            <p>
              We invite you to explore, discover a favourite and make a little
              room for wonder.
            </p>
            <span className="signature-script">
              With warmth, Prem &amp; Honey
            </span>
          </div>
        </div>
      </section>
      <section className="story-values section-pad">
        <div className="container">
          <SectionHeading
            eyebrow="THE RASPURNA SPIRIT"
            title={
              <>
                Little things.
                <br />
                <em>Lasting feelings.</em>
              </>
            }
            text="A few ideas shape the RASPURNA experience."
            align="center"
          />
          <div className="value-grid">
            <article className="value-card">
              <span>01</span>
              <div className="value-icon">✳</div>
              <h3>Thoughtful detail</h3>
              <p>
                An appreciation for the little things that make an experience
                feel considered.
              </p>
            </article>
            <article className="value-card">
              <span>02</span>
              <div className="value-icon">❋</div>
              <h3>Botanical wonder</h3>
              <p>
                A natural, expressive point of view that gives the brand its
                distinctive character.
              </p>
            </article>
            <article className="value-card">
              <span>03</span>
              <div className="value-icon">✧</div>
              <h3>Everyday indulgence</h3>
              <p>
                Making space for small celebrations, shared moments and a little
                delight.
              </p>
            </article>
          </div>
        </div>
      </section>
      <ExperienceBanner
        router={router}
        title={
          <>
            A little more wonder
            <br />
            <em>starts here.</em>
          </>
        }
      />
    </>
  );
}

function MenuPage({ router }) {
  return (
    <>
      <PageHero
        eyebrow="THE COLLECTION"
        title={
          <>
            A little sweet.
            <br />A little savoury.
            <br />
            <em>All RASPURNA.</em>
          </>
        }
        description="Explore artisanal ice cream, botanical desserts and wood-fired pizzas. For current selections, availability and pricing, send us an enquiry."
        image="https://images.unsplash.com/photo-1501446529957-6226bd447c46?auto=format&fit=crop&w=1200&q=88"
        tone="rose"
      />
      <section className="menu-collections section-pad">
        <div className="container">
          <div className="section-topline">
            <SectionHeading
              eyebrow="THREE EXPRESSIONS, ONE EXPERIENCE"
              title={
                <>
                  Find your kind of
                  <br />
                  <em>indulgence.</em>
                </>
              }
              text="From a favourite scoop to a botanical dessert or a wood-fired pizza, there is more than one way to enjoy RASPURNA."
            />
            <span className="section-side-note">
              THE RASPURNA COLLECTION <b>✳</b>
            </span>
          </div>
          <CollectionCards router={router} />
        </div>
      </section>
      {siteContent.products.length > 0 && (
        <section className="menu-products section-pad">
          <div className="container">
            <SectionHeading
              eyebrow="A CLOSER LOOK"
              title="The details"
              text="Discover more from the collection."
            />
            <div className="product-grid">
              {siteContent.products.map((product) => (
                <article
                  className="product-card"
                  key={product.id || product.name}
                >
                  {product.image && (
                    <img
                      src={product.image}
                      alt={product.alt || product.name}
                      loading="lazy"
                    />
                  )}
                  <div>
                    <span className="eyebrow">
                      {product.category || "FROM THE COLLECTION"}
                    </span>
                    <h3>{product.name}</h3>
                    {product.description && <p>{product.description}</p>}
                    {product.ingredients && (
                      <small>{product.ingredients}</small>
                    )}
                    {product.price && <b>{product.price}</b>}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
      <section className="menu-note">
        <div className="container menu-note-inner">
          <div>
            <Eyebrow light>LOOKING FOR SOMETHING SPECIFIC?</Eyebrow>
            <h2>
              Let us help you
              <br />
              <em>find your favourite.</em>
            </h2>
          </div>
          <div>
            <p>
              Ask us about the current collection, flavour details or pricing.
              We would love to help you explore.
            </p>
            <ButtonLink href="/contact" router={router}>
              Enquire about the menu
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}

function CraftPage({ router }) {
  return (
    <>
      <PageHero
        eyebrow="OUR CRAFT"
        title={
          <>
            Considered in
            <br />
            <em>every detail.</em>
          </>
        }
        description="From an indulgent scoop to a botanical dessert or a wood-fired pizza, the experience is in the feeling, the setting and the little details that stay with you."
        image="https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1200&q=88"
        tone="sage"
      />
      <section className="craft-principles section-pad">
        <div className="container">
          <SectionHeading
            eyebrow="THE DETAILS MATTER"
            title={
              <>
                A thoughtful way
                <br />
                to <em>indulge.</em>
              </>
            }
            text="The RASPURNA point of view is guided by a few simple ideas."
          />
          <div className="principle-grid">
            <article className="principle-card principle-card--one">
              <div className="principle-visual">
                <img
                  src="https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=900&q=85"
                  alt="Ice cream served in a bowl"
                  loading="lazy"
                />
              </div>
              <span>01 / THE EXPERIENCE</span>
              <h3>
                Make room
                <br />
                <em>for wonder.</em>
              </h3>
              <p>
                We see dessert as a moment to pause, share and enjoy — never
                just something to rush through.
              </p>
            </article>
            <article className="principle-card principle-card--two">
              <div className="principle-visual">
                <img
                  src="https://images.unsplash.com/photo-1515037893149-de7f840978e2?auto=format&fit=crop&w=900&q=85"
                  alt="A delicate plated dessert"
                  loading="lazy"
                />
              </div>
              <span>02 / THE DETAILS</span>
              <h3>
                Beauty in the
                <br />
                <em>little things.</em>
              </h3>
              <p>
                From the first impression to the final spoonful, the details
                help make an experience memorable.
              </p>
            </article>
            <article className="principle-card principle-card--three">
              <div className="principle-visual">
                <img
                  src="https://images.unsplash.com/photo-1517093157656-b9eccef91cb1?auto=format&fit=crop&w=900&q=85"
                  alt="Botanical details in soft natural light"
                  loading="lazy"
                />
              </div>
              <span>03 / THE POINT OF VIEW</span>
              <h3>
                A botanical
                <br />
                <em>sensibility.</em>
              </h3>
              <p>
                Nature-inspired visual cues and a sense of softness bring a
                distinct character to the RASPURNA world.
              </p>
            </article>
          </div>
        </div>
      </section>
      <section className="craft-pizza-section section-pad">
        <div className="container craft-pizza-grid">
          <div className="craft-pizza-image reveal">
            <img
              src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=88"
              alt="Freshly baked pizza topped with herbs and cheese"
              loading="lazy"
            />
          </div>
          <div className="craft-pizza-copy reveal reveal-delay-1">
            <Eyebrow>THE SAVOURY SIDE</Eyebrow>
            <h2>
              Gather around
              <br />
              the <em>wood fire.</em>
            </h2>
            <p>
              RASPURNA brings a savoury favourite to the table too: wood-fired
              pizzas. Ask us about the current selection and availability.
            </p>
            <ButtonLink href="/menu" router={router} kind="burgundy">
              Explore the menu
            </ButtonLink>
          </div>
        </div>
      </section>
      <section className="craft-quote">
        <div className="container">
          <span className="quote-mark">“</span>
          <blockquote>
            It is the little things that turn a sweet moment into a{" "}
            <em>lasting memory.</em>
          </blockquote>
          <span className="quote-credit">THE RASPURNA POINT OF VIEW</span>
        </div>
      </section>
      <section className="craft-cta section-pad">
        <div className="container craft-cta-inner">
          <ImageCard
            src="https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&w=1100&q=85"
            alt="A dessert moment"
          />
          <div>
            <Eyebrow>MADE FOR MOMENTS</Eyebrow>
            <h2>
              Something lovely
              <br />
              is waiting to be <em>shared.</em>
            </h2>
            <ButtonLink href="/contact" router={router} kind="burgundy">
              Start a conversation
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}

function GalleryGrid({ router, preview = false }) {
  const [activeImage, setActiveImage] = useState(null);
  const images = preview ? galleryImages.slice(0, 4) : galleryImages;
  useEffect(() => {
    if (!activeImage) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") setActiveImage(null);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [activeImage]);
  return (
    <>
      <div
        className={`gallery-grid ${preview ? "gallery-grid--preview" : "gallery-grid--full"}`}
      >
        {images.map((image, index) => (
          <button
            className={`gallery-tile ${image.className || ""} reveal`}
            key={`${image.src}-${index}`}
            type="button"
            onClick={() => setActiveImage(image)}
            aria-label={`Open image ${index + 1}`}
          >
            <img src={image.src} alt={image.alt} loading="lazy" />
            <span className="gallery-tile-zoom">
              <Arrow />
            </span>
          </button>
        ))}
      </div>
      {!preview && (
        <p className="gallery-note">
          A visual moodboard for the RASPURNA world. Replace these reference
          photographs with approved product and brand photography before launch.
        </p>
      )}
      {preview && (
        <div className="gallery-preview-link">
          <SiteLink href="/gallery" router={router} className="underlined-link">
            Explore all imagery <span>↗</span>
          </SiteLink>
        </div>
      )}
      {activeImage && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image"
          onClick={() => setActiveImage(null)}
        >
          <button
            type="button"
            className="lightbox-close"
            aria-label="Close image"
            onClick={() => setActiveImage(null)}
          >
            ×
          </button>
          <img
            src={activeImage.src}
            alt={activeImage.alt}
            onClick={(event) => event.stopPropagation()}
          />
          <p>{activeImage.alt}</p>
        </div>
      )}
    </>
  );
}

function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="THE RASPURNA WORLD"
        title={
          <>
            A moment,
            <br />
            <em>captured.</em>
          </>
        }
        description="A visual moodboard of artisanal ice cream, botanical desserts, wood-fired pizzas and the art of taking a little time to savour."
        image="https://images.unsplash.com/photo-1557142046-c704a3adf364?auto=format&fit=crop&w=1200&q=88"
      />
      <section className="gallery-page-section section-pad">
        <div className="container">
          <div className="gallery-page-heading">
            <Eyebrow>THE GALLERY</Eyebrow>
            <p>Little details. Lovely memories. A world worth exploring.</p>
          </div>
          <GalleryGrid />
        </div>
      </section>
    </>
  );
}

function ExperienceBanner({ router, title }) {
  return (
    <section className="experience-banner">
      <div className="experience-bg" />
      <div className="experience-content container reveal">
        <Eyebrow light>A LITTLE SOMETHING SPECIAL</Eyebrow>
        <h2>
          {title || (
            <>
              Some moments deserve
              <br />
              <em>something extraordinary.</em>
            </>
          )}
        </h2>
        <ButtonLink href="/contact" router={router}>
          Make an enquiry
        </ButtonLink>
      </div>
      <div className="experience-flower">✳</div>
    </section>
  );
}

function ContactForm() {
  const [formState, setFormState] = useState("idle");
  const [values, setValues] = useState({
    name: "",
    email: "",
    phone: "",
    enquiry: "General enquiry",
    message: "",
  });
  const handleChange = (event) =>
    setValues((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!siteContent.formEndpoint) {
      setFormState("not-connected");
      return;
    }
    setFormState("sending");
    try {
      const response = await fetch(siteContent.formEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(values),
      });
      if (!response.ok) throw new Error("Unable to send enquiry");
      setFormState("sent");
      setValues({
        name: "",
        email: "",
        phone: "",
        enquiry: "General enquiry",
        message: "",
      });
    } catch {
      setFormState("error");
    }
  };
  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-topline">
        <span>01 / YOUR DETAILS</span>
        <span>WE WOULD LOVE TO HEAR FROM YOU</span>
      </div>
      <div className="form-row">
        <label>
          Your name
          <input
            name="name"
            value={values.name}
            onChange={handleChange}
            placeholder="Full name"
            required
            autoComplete="name"
          />
        </label>
        <label>
          Email address
          <input
            name="email"
            type="email"
            value={values.email}
            onChange={handleChange}
            placeholder="you@example.com"
            required
            autoComplete="email"
          />
        </label>
      </div>
      <div className="form-row">
        <label>
          Phone number <span className="optional">(optional)</span>
          <input
            name="phone"
            type="tel"
            value={values.phone}
            onChange={handleChange}
            placeholder="Your phone number"
            autoComplete="tel"
          />
        </label>
        <label>
          Enquiry type
          <select name="enquiry" value={values.enquiry} onChange={handleChange}>
            <option>General enquiry</option>
            <option>Collection enquiry</option>
            <option>Wood-fired pizza enquiry</option>
            <option>Collaboration</option>
            <option>Events &amp; occasions</option>
          </select>
        </label>
      </div>
      <label>
        Your message
        <textarea
          name="message"
          rows="4"
          value={values.message}
          onChange={handleChange}
          placeholder="Tell us what is on your mind…"
          required
        />
      </label>
      <div className="form-submit-row">
        <button
          className="button button--burgundy"
          type="submit"
          disabled={formState === "sending"}
        >
          {formState === "sending" ? "Sending…" : "Send your enquiry"} <Arrow />
        </button>
        <span className="form-privacy">
          Your details are used to respond to your enquiry.
        </span>
      </div>
      {formState === "not-connected" && (
        <p className="form-message form-message--notice" role="status">
          The form is designed and ready. Connect a form endpoint in{" "}
          <code>src/data/siteContent.js</code> to receive submissions.
        </p>
      )}
      {formState === "sent" && (
        <p className="form-message" role="status">
          Thank you. Your enquiry has been sent.
        </p>
      )}
      {formState === "error" && (
        <p className="form-message form-message--error" role="alert">
          We could not send your enquiry. Please try again later.
        </p>
      )}
    </form>
  );
}

function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="SAY HELLO"
        title={
          <>
            Let's make
            <br />
            something <em>lovely.</em>
          </>
        }
        description="For ice cream, botanical dessert or wood-fired pizza enquiries, collaborations or a little more information about RASPURNA, leave us a note."
        tone="burgundy"
        compact
      />
      <section className="contact-page-section section-pad">
        <div className="container contact-page-grid">
          <div className="contact-aside reveal">
            <Eyebrow>START A CONVERSATION</Eyebrow>
            <h2>
              We are just
              <br />a note <em>away.</em>
            </h2>
            <p>
              Tell us what you are curious about. We will be glad to hear from
              you.
            </p>
            <div className="contact-detail-list">
              {siteContent.contactEmail && (
                <a href={`mailto:${siteContent.contactEmail}`}>
                  <span>EMAIL</span>
                  {siteContent.contactEmail}
                </a>
              )}
              {siteContent.phone && (
                <a href={`tel:${siteContent.phone}`}>
                  <span>PHONE</span>
                  {siteContent.phone}
                </a>
              )}
              {siteContent.address && (
                <p>
                  <span>ADDRESS</span>
                  {siteContent.address}
                </p>
              )}
              {!siteContent.contactEmail &&
                !siteContent.phone &&
                !siteContent.address && (
                  <p className="detail-note">
                    Confirmed brand contact details will appear here when added
                    to the site settings.
                  </p>
                )}
            </div>
            {siteContent.instagram && (
              <a
                className="instagram-link"
                href={siteContent.instagram}
                target="_blank"
                rel="noreferrer"
              >
                Follow along on Instagram <Arrow />
              </a>
            )}
            {siteContent.whatsapp && (
              <a
                className="instagram-link"
                href={siteContent.whatsapp}
                target="_blank"
                rel="noreferrer"
              >
                Chat on WhatsApp <Arrow />
              </a>
            )}
          </div>
          <div className="contact-form-wrap reveal reveal-delay-1">
            <ContactForm />
          </div>
        </div>
      </section>
      <section className="contact-bottom">
        <div className="container">
          <span>RASPURNA BY PREM &amp; HONEY</span>
          <i>✳</i>
          <span>
            ARTISANAL ICE CREAM · BOTANICAL DESSERTS · WOOD-FIRED PIZZAS
          </span>
        </div>
      </section>
    </>
  );
}

const faqItems = [
  [
    "What is RASPURNA?",
    "RASPURNA by Prem & Honey brings together artisanal ice cream, botanical desserts and wood-fired pizzas.",
  ],
  [
    "What can I explore?",
    "Explore three collections: artisanal ice cream, botanical desserts and wood-fired pizzas.",
  ],
  [
    "Do you serve wood-fired pizzas?",
    "Yes. Wood-fired pizzas are part of the RASPURNA offering. Contact us to ask about the current selection and availability.",
  ],
  [
    "Where can I find flavours and prices?",
    "Please send an enquiry for the current collection, flavour details and pricing. Specific product information is shared once confirmed by the brand.",
  ],
  [
    "How do I make an enquiry?",
    "Use the contact form to tell us what you are interested in. Add your preferred contact details and a short message.",
  ],
  [
    "Can I ask about collaborations or occasions?",
    "Yes. Choose “Collaboration” or “Events & occasions” in the enquiry form and share a few details. The brand can confirm availability directly.",
  ],
];

function FaqPage({ router }) {
  const [open, setOpen] = useState(0);
  return (
    <>
      <PageHero
        eyebrow="A LITTLE CLARITY"
        title={
          <>
            A few things
            <br />
            you might <em>wonder.</em>
          </>
        }
        description="A little help with the most common RASPURNA questions."
        tone="rose"
        compact
      />
      <section className="faq-section section-pad">
        <div className="container faq-layout">
          <div className="faq-intro reveal">
            <Eyebrow>GOOD TO KNOW</Eyebrow>
            <h2>
              Curious?
              <br />
              <em>Ask away.</em>
            </h2>
            <p>Still have a question? We would be happy to hear from you.</p>
            <ButtonLink href="/contact" router={router} kind="burgundy">
              Contact RASPURNA
            </ButtonLink>
          </div>
          <div className="faq-list reveal reveal-delay-1">
            {faqItems.map(([question, answer], index) => (
              <div
                className={`faq-item ${open === index ? "faq-item--open" : ""}`}
                key={question}
              >
                <button
                  type="button"
                  aria-expanded={open === index}
                  onClick={() => setOpen(open === index ? -1 : index)}
                >
                  <span className="faq-index">0{index + 1}</span>
                  <strong>{question}</strong>
                  <i>{open === index ? "−" : "+"}</i>
                </button>
                {open === index && (
                  <div className="faq-answer">
                    <p>{answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function LegalPage({ type }) {
  const isPrivacy = type === "privacy";
  const heading = isPrivacy ? (
    <>
      Your privacy
      <br />
      matters <em>here.</em>
    </>
  ) : (
    <>
      A few simple
      <br />
      <em>understandings.</em>
    </>
  );
  return (
    <>
      <PageHero
        eyebrow={isPrivacy ? "PRIVACY NOTICE" : "WEBSITE TERMS"}
        title={heading}
        description={
          isPrivacy
            ? "How information shared through this website is intended to be handled."
            : "A few guidelines for using the RASPURNA website."
        }
        tone="burgundy"
        compact
      />
      <section className="legal-section section-pad">
        <div className="container legal-copy">
          <div className="legal-alert">
            <span>PLEASE NOTE</span>
            <p>
              This is an editable starter page, not a final legal document. The
              brand owner should review and approve the wording, data practices
              and applicable terms before publishing.
            </p>
          </div>
          {isPrivacy ? (
            <>
              <h2>Information you share</h2>
              <p>
                The contact form asks for your name, email address, optional
                phone number and message so the brand can respond to your
                enquiry. The form does not send information until a submission
                endpoint is configured.
              </p>
              <h2>How information is used</h2>
              <p>
                When connected to a form service, submitted details should be
                used only for the purposes described by the brand, such as
                responding to the enquiry. The brand should add its chosen
                service provider, retention period, access controls and deletion
                process before launch.
              </p>
              <h2>Cookies and analytics</h2>
              <p>
                No analytics or advertising integrations are configured in this
                starter website. Add details here if tracking, embedded services
                or cookies are introduced.
              </p>
              <h2>Questions</h2>
              <p>
                For privacy questions, use the contact page. Confirm and publish
                the brand's legal contact details before launch.
              </p>
            </>
          ) : (
            <>
              <h2>Using this website</h2>
              <p>
                This website introduces RASPURNA by Prem &amp; Honey and its
                artisanal ice cream, botanical dessert and wood-fired pizza
                collections. Content is provided for general brand and enquiry
                purposes.
              </p>
              <h2>Product information</h2>
              <p>
                Product descriptions, availability and prices should be
                confirmed directly with the brand. Nothing on this starter
                website should be treated as a confirmed order, quotation or
                guarantee of availability.
              </p>
              <h2>Images and brand assets</h2>
              <p>
                The RASPURNA name, logo and supplied brand artwork belong to the
                brand owner. Reference photography used during development must
                be replaced with approved brand photography before commercial
                launch.
              </p>
              <h2>Updates</h2>
              <p>
                The brand owner should add its final business identity,
                governing law, jurisdiction, cancellation and other applicable
                terms before publishing this page.
              </p>
            </>
          )}
        </div>
      </section>
    </>
  );
}

function NotFoundPage({ router }) {
  return (
    <section className="not-found">
      <div className="container">
        <Eyebrow>404 / PAGE NOT FOUND</Eyebrow>
        <h1>
          This page seems
          <br />
          <em>to have wandered.</em>
        </h1>
        <p>Let's take you back to the RASPURNA world.</p>
        <ButtonLink href="/" router={router} kind="gold">
          Back to home
        </ButtonLink>
      </div>
    </section>
  );
}

function Footer({ router }) {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <SiteLink
            href="/"
            router={router}
            className="footer-brand-image"
            aria-label="Raspurna by Prem and Honey home"
          >
            <img
              src="/images/raspurna-logo-lockup.png"
              alt="RASPURNA by Prem &amp; Honey — extracted lotus emblem and gold wordmark"
              loading="lazy"
            />
          </SiteLink>
          <p>
            Artisanal ice cream, botanical desserts
            <br />
            &amp; wood-fired pizzas.
          </p>
        </div>
        <div className="footer-col">
          <span className="footer-label">EXPLORE</span>
          {ROUTES.slice(1).map((item) => (
            <SiteLink key={item.path} href={item.path} router={router}>
              {item.label}
            </SiteLink>
          ))}
        </div>
        <div className="footer-col">
          <span className="footer-label">HERE TO HELP</span>
          <SiteLink href="/faq" router={router}>
            FAQs
          </SiteLink>
          <SiteLink href="/contact" router={router}>
            Make an enquiry
          </SiteLink>
          {siteContent.contactEmail && (
            <a href={`mailto:${siteContent.contactEmail}`}>Email us</a>
          )}
          {siteContent.instagram && (
            <a href={siteContent.instagram} target="_blank" rel="noreferrer">
              Instagram ↗
            </a>
          )}
          {siteContent.whatsapp && (
            <a href={siteContent.whatsapp} target="_blank" rel="noreferrer">
              WhatsApp ↗
            </a>
          )}
        </div>
        <div className="footer-note">
          <span className="footer-label">A LITTLE NOTE</span>
          <p>
            Make a little room for wonder. The best moments are often the ones
            we take time to savour.
          </p>
          <BotanicalMark />
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} RASPURNA BY PREM &amp; HONEY</span>
        <div>
          <SiteLink href="/privacy" router={router}>
            Privacy notice
          </SiteLink>
          <SiteLink href="/terms" router={router}>
            Website terms
          </SiteLink>
        </div>
        <a
          href="#top"
          onClick={(event) => {
            event.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          BACK TO TOP ↑
        </a>
      </div>
    </footer>
  );
}

function useReveal(path) {
  useEffect(() => {
    document.documentElement.classList.add("reveal-ready");
    const elements = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.08, rootMargin: "0px 0px -20px 0px" },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [path]);
}

export default function App() {
  const router = useRouter();
  useReveal(router.path);
  const meta = useMemo(
    () =>
      PAGE_META[router.path] || [
        "Page not found | RASPURNA",
        "The requested RASPURNA page could not be found.",
      ],
    [router.path],
  );
  useEffect(() => {
    document.title = meta[0];
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", meta[1]);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", meta[0]);
    const ogDescription = document.querySelector(
      'meta[property="og:description"]',
    );
    if (ogDescription) ogDescription.setAttribute("content", meta[1]);
  }, [meta]);

  let page;
  switch (router.path) {
    case "/":
      page = <HomePage router={router} />;
      break;
    case "/our-story":
      page = <StoryPage router={router} />;
      break;
    case "/menu":
      page = <MenuPage router={router} />;
      break;
    case "/our-craft":
      page = <CraftPage router={router} />;
      break;
    case "/gallery":
      page = <GalleryPage />;
      break;
    case "/contact":
      page = <ContactPage />;
      break;
    case "/faq":
      page = <FaqPage router={router} />;
      break;
    case "/privacy":
      page = <LegalPage type="privacy" />;
      break;
    case "/terms":
      page = <LegalPage type="terms" />;
      break;
    default:
      page = <NotFoundPage router={router} />;
  }

  return (
    <div id="top">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header router={router} />
      <main id="main" key={router.path}>
        {page}
      </main>
      <Footer router={router} />
    </div>
  );
}
