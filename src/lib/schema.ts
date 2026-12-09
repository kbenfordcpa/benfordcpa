import { faqs, siteConfig } from "./site";

const {
  name,
  url,
  email,
  telephone,
  serviceArea,
  founder,
  description,
  tagline,
} = siteConfig;

export const organizationId = `${url}/#organization`;
export const founderId = `${url}/about#kolby-benford`;

const alabamaAreaId = `${url}/#area-alabama`;
const lauderdaleCountyId = `${url}/#area-lauderdale-county`;
const colbertCountyId = `${url}/#area-colbert-county`;

/**
 * Service-area places only. No street address and no postal code.
 * Tuscumbia is a city served, not the firm's locality.
 */
export function areaServedPlaces() {
  const alabama = {
    "@type": "State" as const,
    "@id": alabamaAreaId,
    name: serviceArea.stateName,
    address: {
      "@type": "PostalAddress" as const,
      addressRegion: serviceArea.region,
      addressCountry: serviceArea.country,
    },
  };

  const lauderdale = {
    "@type": "AdministrativeArea" as const,
    "@id": lauderdaleCountyId,
    name: "Lauderdale County",
    address: {
      "@type": "PostalAddress" as const,
      addressRegion: serviceArea.region,
      addressCountry: serviceArea.country,
    },
    containedInPlace: { "@id": alabamaAreaId },
  };

  const colbert = {
    "@type": "AdministrativeArea" as const,
    "@id": colbertCountyId,
    name: "Colbert County",
    address: {
      "@type": "PostalAddress" as const,
      addressRegion: serviceArea.region,
      addressCountry: serviceArea.country,
    },
    containedInPlace: { "@id": alabamaAreaId },
  };

  const countyIdByCity: Record<
    (typeof serviceArea.cities)[number],
    string
  > = {
    Florence: lauderdaleCountyId,
    "Muscle Shoals": colbertCountyId,
    Sheffield: colbertCountyId,
    Tuscumbia: colbertCountyId,
  };

  const cities = serviceArea.cities.map((city) => ({
    "@type": "City" as const,
    name: city,
    address: {
      "@type": "PostalAddress" as const,
      addressLocality: city,
      addressRegion: serviceArea.region,
      addressCountry: serviceArea.country,
    },
    containedInPlace: { "@id": countyIdByCity[city] },
  }));

  const shoals = {
    "@type": "Place" as const,
    name: serviceArea.regionName,
    address: {
      "@type": "PostalAddress" as const,
      addressRegion: serviceArea.region,
      addressCountry: serviceArea.country,
    },
    containedInPlace: { "@id": alabamaAreaId },
  };

  return [...cities, shoals, lauderdale, colbert, alabama];
}

function businessReference() {
  return {
    "@type": "AccountingService" as const,
    "@id": organizationId,
    name,
    url,
  };
}

function personReference() {
  return {
    "@type": "Person" as const,
    "@id": founderId,
    name: founder.name,
    honorificSuffix: founder.honorificSuffix,
    url: `${url}/about`,
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${url}/#website`,
    name,
    url,
    description: `${tagline} ${description}`,
    publisher: businessReference(),
  };
}

export function professionalServiceJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "AccountingService",
    "@id": organizationId,
    name,
    legalName: name,
    alternateName: siteConfig.shortName,
    url,
    email,
    telephone,
    description: `${tagline} ${description} ${serviceArea.areasServedLine}`,
    slogan: tagline,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Florence",
      addressRegion: serviceArea.region,
      addressCountry: serviceArea.country,
    },
    areaServed: areaServedPlaces(),
    founder: personReference(),
    employee: personReference(),
    knowsAbout: [
      "Tax preparation",
      "Tax planning",
      "Real estate taxation",
      "Bookkeeping",
      "QuickBooks bookkeeping",
      "AI implementation for finance",
      "Virtual CFO",
      "Accounting system setup",
    ],
  };
}

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": founderId,
    name: founder.name,
    jobTitle: founder.jobTitle,
    honorificSuffix: founder.honorificSuffix,
    description:
      "Kolby Benford, CPA, CFE, MAcc. Licensed Alabama CPA (2022), Certified Fraud Examiner, and Master of Accountancy. Public accounting background with a focus on real estate taxation; Controller experience in Florence, AL. Founder of Benford Consulting, LLC.",
    hasCredential: [
      {
        "@type": "EducationalOccupationalCredential",
        name: "Certified Public Accountant",
        alternateName: "CPA",
        credentialCategory: "certification",
        description: "Licensed Certified Public Accountant in Alabama (2022).",
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: "Certified Fraud Examiner",
        alternateName: "CFE",
        credentialCategory: "certification",
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: "Master of Accountancy",
        alternateName: "MAcc",
        credentialCategory: "degree",
        educationalLevel: "Master's degree",
      },
    ],
    worksFor: businessReference(),
    alumniOf: {
      "@type": "EducationalOrganization",
      name: "United States Air Force Academy",
    },
    knowsAbout: [
      "Certified Public Accountant",
      "Certified Fraud Examiner",
      "Tax preparation",
      "Real estate taxation",
      "Tax planning",
      "Bookkeeping",
      "Financial stewardship",
    ],
    url: `${url}/about`,
    email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Florence",
      addressRegion: serviceArea.region,
      addressCountry: serviceArea.country,
    },
  };
}

export function faqPageJsonLd(
  items: readonly { question: string; answer: string }[] = faqs,
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${url}${item.path}`,
    })),
  };
}

export function serviceJsonLd(service: {
  slug: string;
  title: string;
  summary: string;
  detailParagraph?: string;
}) {
  const serviceUrl = `${url}/services/${service.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${serviceUrl}#service`,
    name: service.title,
    description: service.detailParagraph || service.summary,
    serviceType: service.title,
    url: serviceUrl,
    provider: [businessReference(), personReference()],
    areaServed: areaServedPlaces(),
  };
}

export function webPageJsonLd(page: {
  path: string;
  title: string;
  description: string;
}) {
  const pageUrl = `${url}${page.path}`;
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": pageUrl,
    name: page.title,
    headline: page.title,
    description: page.description,
    url: pageUrl,
    author: personReference(),
    publisher: businessReference(),
    isPartOf: {
      "@type": "WebSite",
      "@id": `${url}/#website`,
      name,
      url,
    },
    about: businessReference(),
  };
}

export function articleJsonLd(post: {
  title: string;
  description: string;
  date: string;
  author: string;
  slug: string;
}) {
  const articleUrl = `${url}/blog/${post.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${articleUrl}#article`,
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    author: personReference(),
    publisher: businessReference(),
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl,
    },
    url: articleUrl,
  };
}
