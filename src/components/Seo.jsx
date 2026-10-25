import { useEffect } from "react";

const defaultTitle = "TechVers | Web Development, Mobile Apps & AI Solutions";
const defaultDescription =
  "TechVers builds custom web apps, mobile apps, AI automation, WhatsApp bots, and SaaS platforms for startups and enterprises.";
const defaultUrl = "https://techvers.in";
const defaultImage = "https://techvers.in/logo.png";

function setMetaTag(selector, attributes) {
  let tag = document.head.querySelector(selector);

  if (!tag) {
    tag = document.createElement("meta");
    document.head.appendChild(tag);
  }

  Object.entries(attributes).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") return;
    tag.setAttribute(key, value);
  });

  return tag;
}

function setCanonicalUrl(url) {
  let link = document.head.querySelector('link[rel="canonical"]');

  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }

  link.setAttribute("href", url);
}

export default function Seo({
  title = defaultTitle,
  description = defaultDescription,
  canonical = defaultUrl,
  ogTitle,
  ogDescription,
  ogType = "website",
  ogImage = defaultImage,
  twitterCard = "summary_large_image",
  robots = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
}) {
  useEffect(() => {
    document.title = title;

    setMetaTag('meta[name="description"]', {
      name: "description",
      content: description,
    });

    setMetaTag('meta[name="robots"]', {
      name: "robots",
      content: robots,
    });

    setMetaTag('meta[property="og:title"]', {
      property: "og:title",
      content: ogTitle || title,
    });

    setMetaTag('meta[property="og:description"]', {
      property: "og:description",
      content: ogDescription || description,
    });

    setMetaTag('meta[property="og:type"]', {
      property: "og:type",
      content: ogType,
    });

    setMetaTag('meta[property="og:url"]', {
      property: "og:url",
      content: canonical,
    });

    setMetaTag('meta[property="og:image"]', {
      property: "og:image",
      content: ogImage,
    });

    setMetaTag('meta[name="twitter:card"]', {
      name: "twitter:card",
      content: twitterCard,
    });

    setMetaTag('meta[name="twitter:title"]', {
      name: "twitter:title",
      content: ogTitle || title,
    });

    setMetaTag('meta[name="twitter:description"]', {
      name: "twitter:description",
      content: ogDescription || description,
    });

    setMetaTag('meta[name="twitter:image"]', {
      name: "twitter:image",
      content: ogImage,
    });

    setCanonicalUrl(canonical);
  }, [title, description, canonical, ogTitle, ogDescription, ogType, ogImage, twitterCard, robots]);

  return null;
}
