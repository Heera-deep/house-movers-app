import { Helmet } from 'react-helmet-async';
import { BUSINESS } from '../data/business';
import { FAQS } from '../data/faqs';
import { REVIEWS, REVIEWS_META } from '../data/reviews';
import { SERVICES } from '../data/services';

export function SeoHead() {
  const movingCompanySchema = {
    '@context': 'https://schema.org',
    '@type': 'MovingCompany',
    '@id': `${BUSINESS.siteUrl}/#movingcompany`,
    name: BUSINESS.name,
    url: BUSINESS.siteUrl,
    logo: `${BUSINESS.siteUrl}/logo.webp`,
    image: `${BUSINESS.siteUrl}/og-image.webp`,
    description: BUSINESS.seo.description,
    telephone: BUSINESS.phoneE164,
    email: BUSINESS.email,
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: BUSINESS.address.street,
      addressLocality: BUSINESS.address.suburb,
      addressRegion: BUSINESS.address.state,
      postalCode: BUSINESS.address.postcode,
      addressCountry: BUSINESS.address.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: -37.8136,
      longitude: 144.9631,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '07:00',
        closes: '19:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Saturday', 'Sunday'],
        opens: '08:00',
        closes: '17:00',
      },
    ],
    areaServed: {
      '@type': 'AdministrativeArea',
      name: 'Greater Melbourne, Victoria',
    },
    sameAs: [BUSINESS.social.facebook, BUSINESS.social.x, BUSINESS.social.instagram],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: String(REVIEWS_META.ratingValue),
      bestRating: String(REVIEWS_META.bestRating),
      worstRating: '1',
      ratingCount: String(REVIEWS_META.reviewCount),
      reviewCount: String(REVIEWS_META.reviewCount),
    },
    review: REVIEWS.slice(0, 3).map((r) => ({
      '@type': 'Review',
      author: {
        '@type': 'Person',
        name: r.author,
      },
      reviewRating: {
        '@type': 'Rating',
        ratingValue: String(r.rating),
        bestRating: '5',
        worstRating: '1',
      },
      reviewBody: r.text,
    })),
  };

  const servicesSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `${BUSINESS.name} Services`,
    itemListElement: SERVICES.map((service, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Service',
        name: service.title,
        description: service.description,
        provider: {
          '@type': 'MovingCompany',
          name: BUSINESS.name,
        },
        areaServed: 'Melbourne, Victoria',
        url: `${BUSINESS.siteUrl}${service.href}`,
      },
    })),
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <Helmet>
      <html lang="en-AU" />
      <title>{BUSINESS.seo.title}</title>
      <meta name="description" content={BUSINESS.seo.description} />
      <meta name="keywords" content={BUSINESS.seo.keywords} />
      <meta name="theme-color" content="#0B4B27" />
      <link rel="canonical" href={BUSINESS.seo.canonicalUrl} />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={BUSINESS.name} />
      <meta property="og:title" content={BUSINESS.seo.title} />
      <meta property="og:description" content={BUSINESS.seo.description} />
      <meta property="og:url" content={BUSINESS.seo.canonicalUrl} />
      <meta property="og:image" content={`${BUSINESS.siteUrl}/og-image.webp`} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={BUSINESS.seo.title} />
      <meta name="twitter:description" content={BUSINESS.seo.description} />
      <meta name="twitter:image" content={`${BUSINESS.siteUrl}/og-image.webp`} />

      {/* JSON-LD Structured Data */}
      <script type="application/ld+json">{JSON.stringify(movingCompanySchema)}</script>
      <script type="application/ld+json">{JSON.stringify(servicesSchema)}</script>
      <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
    </Helmet>
  );
}
