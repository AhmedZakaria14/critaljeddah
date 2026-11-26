import { internationalPhoneNumber, phoneNumber, whatsappUrl } from '@/lib/contact';

export const localBusiness = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://www.haddad-jeddah.com/#localbusiness",
  "name": "حداد كريتال جدة",
  "url": "https://www.haddad-jeddah.com/",
  "telephone": internationalPhoneNumber,
  "description": `الموقع متاح للإيجار للتواصل ${phoneNumber}. ورشة حدادة وكريتال في جدة متخصصة في تفصيل وتركيب الأبواب والشبابيك والدرابزين والمظلات والسواتر والأعمال الحديدية المخصصة.`,
  "areaServed": {
    "@type": "City",
    "name": "جدة"
  },
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "جدة",
    "addressCountry": "SA"
  },
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": [
      "Saturday",
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday"
    ],
    "opens": "08:00",
    "closes": "22:00"
  },
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": internationalPhoneNumber,
    "contactType": "customer service",
    "availableLanguage": [
      "ar"
    ]
  },
  "sameAs": [
    whatsappUrl
  ],
  "image": "https://www.haddad-jeddah.com/media/geometric-metal-gate.jpeg"
};
