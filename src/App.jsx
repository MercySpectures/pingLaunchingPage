import { useEffect, useState } from "react";
import "./App.css";
import FooterStrip from "./components/FooterStrip";
import HeroSection from "./components/HeroSection";
import MapPanel from "./components/MapPanel";

const SEO_CONFIG = {
  title: "Ping - Find your people in Indore",
  description:
    "Ping helps Indore residents discover nearby friends, coffee meetups, morning runs, and shared plans in real time.",
  url: "https://pingnow.in",
  image: "/pingLogo.png",
  siteName: "Ping",
  keywords:
    "Ping, Indore, nearby friends, meetups, spontaneous plans, social app, launch, coffee runs, community",
};

function useSEO() {
  useEffect(() => {
    const setMeta = (name, content, isProperty = false) => {
      const selector = isProperty
        ? `meta[property="${name}"]`
        : `meta[name="${name}"]`;
      let element = document.querySelector(selector);

      if (!element) {
        element = document.createElement("meta");
        if (isProperty) {
          element.setAttribute("property", name);
        } else {
          element.setAttribute("name", name);
        }
        document.head.appendChild(element);
      }

      element.setAttribute("content", content);
    };

    const setLink = (rel, href) => {
      let element = document.querySelector(`link[rel="${rel}"]`);
      if (!element) {
        element = document.createElement("link");
        element.setAttribute("rel", rel);
        document.head.appendChild(element);
      }
      element.setAttribute("href", href);
    };

    const upsertStructuredData = (json) => {
      let element = document.querySelector("script[data-ping-jsonld]");
      if (!element) {
        element = document.createElement("script");
        element.setAttribute("type", "application/ld+json");
        element.setAttribute("data-ping-jsonld", "true");
        document.head.appendChild(element);
      }
      element.textContent = JSON.stringify(json);
    };

    document.title = SEO_CONFIG.title;
    setMeta("description", SEO_CONFIG.description);
    setMeta("keywords", SEO_CONFIG.keywords);
    setMeta("author", "Ping");
    setMeta("robots", "index, follow, max-image-preview:large, max-snippet:-1");
    setMeta("googlebot", "index, follow");
    setMeta("theme-color", "#ffffff");
    setMeta("viewport", "width=device-width, initial-scale=1");
    setMeta("og:title", SEO_CONFIG.title, true);
    setMeta("og:description", SEO_CONFIG.description, true);
    setMeta("og:type", "website", true);
    setMeta("og:url", SEO_CONFIG.url, true);
    setMeta("og:site_name", SEO_CONFIG.siteName, true);
    setMeta("og:image", SEO_CONFIG.image, true);
    setMeta("og:image:alt", SEO_CONFIG.title, true);
    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", SEO_CONFIG.title);
    setMeta("twitter:description", SEO_CONFIG.description);
    setMeta("twitter:image", SEO_CONFIG.image);
    setMeta("twitter:creator", "@pingapp");
    setMeta("twitter:site", "@pingapp");
    setMeta("instagram:site", "https://www.instagram.com/app.ping.official/");
    setMeta("instagram:handle", "@app.ping.official");

    setLink("canonical", SEO_CONFIG.url);

    let fontLink = document.querySelector("link[data-ping-font]");
    if (!fontLink) {
      fontLink = document.createElement("link");
      fontLink.setAttribute("data-ping-font", "1");
      fontLink.setAttribute("rel", "stylesheet");
      fontLink.setAttribute(
        "href",
        "https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;0,9..40,800&display=swap",
      );
      document.head.appendChild(fontLink);
    }

    upsertStructuredData({
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: SEO_CONFIG.siteName,
      url: SEO_CONFIG.url,
      description: SEO_CONFIG.description,
      inLanguage: "en",
      publisher: {
        "@type": "Organization",
        name: SEO_CONFIG.siteName,
        logo: {
          "@type": "ImageObject",
          url: SEO_CONFIG.image,
        },
      },
      potentialAction: {
        "@type": "SearchAction",
        target: `${SEO_CONFIG.url}?q={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    });
  }, []);
}

export default function PingLaunch() {
  useSEO();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");

  const submit = async (event) => {
    event.preventDefault();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("err");
      setTimeout(() => setStatus("idle"), 2000);
      return;
    }

    setStatus("loading");

    try {
      const response = await fetch(
        "https://formsubmit.co/ajax/app.ping.official@gmail.com",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            email,
            _subject: "New Ping Launch Waitlist Sign-up!",
          }),
        },
      );

      if (response.ok) {
        setStatus("done");
      } else {
        setStatus("err");
        setTimeout(() => setStatus("idle"), 2000);
      }
    } catch (error) {
      setStatus("err");
      setTimeout(() => setStatus("idle"), 2000);
    }
  };

  const indoreCenter = [22.7196, 75.8577];

  return (
    <div id="app-shell" className="app-shell">
      <section id="hero-panel" className="hero-panel">
        <HeroSection
          email={email}
          setEmail={setEmail}
          status={status}
          setStatus={setStatus}
          submit={submit}
        />
      </section>

      <section id="map-panel" className="map-panel">
        <MapPanel indoreCenter={indoreCenter} />
      </section>

      <FooterStrip />
    </div>
  );
}
