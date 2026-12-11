import { courses, faqs, reviews } from "@/lib/data";
import { site } from "@/lib/site";

const businessId = `${site.url}/#driving-school`;

export function buildJsonLd() {
  const drivingSchool = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "DrivingSchool"],
    "@id": businessId,
    name: site.name,
    alternateName: "Shiv Shakti Driving School Jodhpur",
    slogan: site.tagline,
    description: site.description,
    knowsLanguage: ["Hindi", "English"],
    url: site.url,
    telephone: site.phoneRaw,
    email: site.email,
    image: `${site.url}/assets/hero.jpg`,
    logo: `${site.url}/icon.svg`,
    priceRange: "₹₹",
    currenciesAccepted: "INR",
    paymentAccepted: "Cash, UPI",
    founder: {
      "@type": "Person",
      name: site.owner,
      jobTitle: "Founder & Head Trainer",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    areaServed: [
      { "@type": "City", name: "Jodhpur" },
      { "@type": "AdministrativeArea", name: "Rajasthan" },
      ...site.areasServed
        .filter((area) => area !== "Jodhpur")
        .map((area) => ({ "@type": "Place", name: `${area}, Jodhpur` })),
    ],
    hasMap: site.mapLink,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: site.openingHours.days,
        opens: site.openingHours.opens,
        closes: site.openingHours.closes,
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: site.rating.value,
      reviewCount: site.rating.count,
      bestRating: 5,
      worstRating: 1,
    },
    review: reviews.map((review) => ({
      "@type": "Review",
      reviewRating: {
        "@type": "Rating",
        ratingValue: 5,
        bestRating: 5,
      },
      author: { "@type": "Person", name: review.name },
      reviewBody: review.quote,
    })),
    makesOffer: courses.map((course) => ({
      "@type": "Offer",
      name: course.name,
      description: course.description,
      price: course.price,
      priceCurrency: "INR",
      category: "Driving lessons",
      url: `${site.url}/#courses`,
      itemOffered: {
        "@type": "Service",
        name: course.name,
        serviceType: "Driving school",
        description: course.description,
        areaServed: "Jodhpur, Rajasthan",
        provider: { "@id": businessId },
      },
    })),
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: site.url,
    name: site.name,
    description: site.description,
    inLanguage: "en-IN",
    publisher: { "@id": businessId },
  };

  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${site.url}/#faq`,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return {
    "@context": "https://schema.org",
    "@graph": [drivingSchool, website, faqPage],
  };
}
