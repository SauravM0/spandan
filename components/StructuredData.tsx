import Script from 'next/script'

interface StructuredDataProps {
  type?: 'LocalBusiness' | 'MedicalOrganization' | 'FAQPage'
}

export default function StructuredData({ type = 'MedicalOrganization' }: StructuredDataProps) {
  const localBusinessData = {
    "@context": "https://schema.org",
    "@type": "MedicalOrganization",
    "name": "Spandan Super Speciality Clinic",
    "description": "Comprehensive healthcare services with modern diagnostic facilities, expert medical consultation, and personalized care.",
    "url": "https://spandanclinic.com",
    "telephone": "+91-9876543210",
    "email": "info@spandanclinic.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "123 Main Street",
      "addressLocality": "Pune",
      "addressRegion": "Maharashtra",
      "postalCode": "411001",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "18.5204",
      "longitude": "73.8567"
    },
    "openingHours": [
      "Mo-Sa 08:00-19:00"
    ],
    "medicalSpecialty": [
      "General Medicine",
      "Diagnostic Services",
      "Preventive Care",
      "Lab Testing"
    ],
    "priceRange": "₹₹",
    "sameAs": [
      "https://facebook.com/spandanclinic",
      "https://instagram.com/spandanclinic"
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Medical Services",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "MedicalTest",
            "name": "Complete Blood Count",
            "description": "Comprehensive blood analysis"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "MedicalTest",
            "name": "Health Checkup Package",
            "description": "Complete health screening"
          }
        }
      ]
    }
  }

  const faqData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What are your consultation fees?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Our consultation fees start from ₹300. Please contact us for specific service pricing."
        }
      },
      {
        "@type": "Question", 
        "name": "Do you provide same-day lab reports?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, we provide same-day digital reports for most lab tests. Some specialized tests may take 24-48 hours."
        }
      },
      {
        "@type": "Question",
        "name": "What are your operating hours?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We are open Monday to Saturday from 8:00 AM to 7:00 PM. Emergency services are available 24/7."
        }
      },
      {
        "@type": "Question",
        "name": "Do you accept health insurance?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, we accept most major health insurance plans. Please check with our staff for your specific insurance coverage."
        }
      }
    ]
  }

  const getStructuredData = () => {
    switch (type) {
      case 'LocalBusiness':
      case 'MedicalOrganization':
        return localBusinessData
      case 'FAQPage':
        return faqData
      default:
        return localBusinessData
    }
  }

  return (
    <Script
      id={`structured-data-${type}`}
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(getStructuredData())
      }}
    />
  )
}
