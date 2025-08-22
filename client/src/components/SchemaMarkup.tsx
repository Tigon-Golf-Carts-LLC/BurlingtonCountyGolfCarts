interface SchemaMarkupProps {
  schema: object;
}

export default function SchemaMarkup({ schema }: SchemaMarkupProps) {
  return (
    <script 
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// Schema generators for different page types
export const generateOrganizationSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Burlington County Golf Carts",
  "alternateName": "BCGC",
  "description": "Premier golf cart dealer in Burlington County, New Jersey specializing in DENAGO and EVOLUTION electric vehicles with sales, service, and rentals.",
  "url": "https://burlingtoncountygolfcarts.com",
  "logo": "https://burlingtoncountygolfcarts.com/attached_assets/Burlington Golf Carts (1)_1755791539213.png",
  "image": [
    "https://burlingtoncountygolfcarts.com/attached_assets/Burlington Golf Carts (1)_1755791539213.png"
  ],
  "telephone": "1-844-844-6638",
  "email": "sales@burlingtongolfcarts.com",
  "address": {
    "@type": "PostalAddress",
    "addressRegion": "NJ",
    "addressCountry": "US",
    "addressLocality": "Burlington County"
  },
  "areaServed": {
    "@type": "State",
    "name": "New Jersey"
  },
  "serviceArea": {
    "@type": "GeoCircle",
    "geoMidpoint": {
      "@type": "GeoCoordinates",
      "latitude": 39.9500,
      "longitude": -74.7500
    },
    "geoRadius": "50000"
  },
  "foundingDate": "2008",
  "numberOfEmployees": "15-25",
  "slogan": "Professional golf cart services delivered to your town",
  "brand": ["DENAGO", "EVOLUTION"],
  "sameAs": [
    "https://www.facebook.com/burlingtoncountygolfcarts",
    "https://www.instagram.com/burlingtoncountygolfcarts"
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Golf Cart Sales and Services",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Product",
          "name": "Electric Golf Carts"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Golf Cart Rentals"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Golf Cart Service & Repair"
        }
      }
    ]
  }
});

export const generateLocalBusinessSchema = () => ({
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://burlingtoncountygolfcarts.com/#localbusiness",
  "name": "Burlington County Golf Carts",
  "description": "Premier golf cart dealer serving all 40 Burlington County municipalities with electric vehicle sales, service, and rentals.",
  "url": "https://burlingtoncountygolfcarts.com",
  "telephone": "1-844-844-6638",
  "email": "sales@tigongolfcarts.com",
  "priceRange": "$$$",
  "currenciesAccepted": "USD",
  "paymentAccepted": "Cash, Credit Card, Financing",
  "openingHours": [
    "Mo-Fr 09:00-17:00",
    "Sa 09:00-17:00"
  ],
  "address": {
    "@type": "PostalAddress",
    "addressRegion": "NJ",
    "addressCountry": "US",
    "addressLocality": "Burlington County"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 39.8238,
    "longitude": -74.5889
  },
  "areaServed": [
    "Bass River Township", "Beverly City", "Bordentown City", "Bordentown Township", 
    "Burlington City", "Burlington Township", "Chesterfield Township", "Cinnaminson Township",
    "Delanco Township", "Delran Township", "Eastampton Township", "Edgewater Park Township",
    "Evesham Township", "Fieldsboro Borough", "Florence Township", "Hainesport Township",
    "Lumberton Township", "Mansfield Township", "Maple Shade Township", "Medford Township",
    "Medford Lakes Borough", "Moorestown Township", "Mount Holly Township", "Mount Laurel Township",
    "New Hanover Township", "North Hanover Township", "Palmyra Borough", "Pemberton Borough",
    "Pemberton Township", "Riverside Township", "Riverton Borough", "Shamong Township",
    "Southampton Township", "Springfield Township", "Tabernacle Township", "Washington Township",
    "Westampton Township", "Willingboro Township", "Woodland Township", "Wrightstown Borough"
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Golf Cart Products and Services",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Product",
          "name": "DENAGO Electric Golf Carts",
          "brand": "DENAGO"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Product",
          "name": "EVOLUTION Golf Carts",
          "brand": "EVOLUTION"
        }
      }
    ]
  }
});

export const generateWebsiteSchema = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://burlingtoncountygolfcarts.com/#website",
  "name": "Burlington County Golf Carts",
  "description": "Official website for Burlington County Golf Carts - New Jersey's premier electric golf cart dealer",
  "url": "https://burlingtoncountygolfcarts.com",
  "potentialAction": {
    "@type": "SearchAction",
    "target": {
      "@type": "EntryPoint",
      "urlTemplate": "https://burlingtoncountygolfcarts.com/inventory?search={search_term_string}"
    },
    "query-input": "required name=search_term_string"
  },
  "publisher": {
    "@type": "Organization",
    "name": "Burlington County Golf Carts"
  }
});

export const generateBreadcrumbSchema = (items: Array<{name: string, url: string}>) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": items.map((item, index) => ({
    "@type": "ListItem",
    "position": index + 1,
    "name": item.name,
    "item": item.url
  }))
});

export const generateProductSchema = (vehicle: any) => ({
  "@context": "https://schema.org",
  "@type": "Product",
  "@id": `https://burlingtoncountygolfcarts.com/vehicles/${vehicle.id}#product`,
  "name": vehicle.name,
  "description": vehicle.description,
  "brand": {
    "@type": "Brand",
    "name": vehicle.brand
  },
  "category": vehicle.category,
  "image": vehicle.images?.map((img: string) => `https://burlingtoncountygolfcarts.com${img}`) || [],
  "offers": {
    "@type": "Offer",
    "price": vehicle.price,
    "priceCurrency": "USD",
    "availability": vehicle.inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
    "seller": {
      "@type": "Organization",
      "name": "Burlington County Golf Carts"
    },
    "url": `https://burlingtoncountygolfcarts.com/vehicles/${vehicle.id}`
  },
  "additionalProperty": [
    {
      "@type": "PropertyValue",
      "name": "Top Speed",
      "value": vehicle.specifications?.topSpeed
    },
    {
      "@type": "PropertyValue", 
      "name": "Range",
      "value": vehicle.specifications?.range
    },
    {
      "@type": "PropertyValue",
      "name": "Seating Capacity",
      "value": vehicle.specifications?.seatingCapacity
    },
    {
      "@type": "PropertyValue",
      "name": "Battery Type",
      "value": vehicle.specifications?.batteryType
    }
  ],
  "manufacturer": {
    "@type": "Organization",
    "name": vehicle.brand
  }
});

export const generateServiceSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Golf Cart Services",
  "description": "Comprehensive golf cart sales, service, repair, and rental services in Burlington County, New Jersey",
  "provider": {
    "@type": "LocalBusiness",
    "name": "Burlington County Golf Carts"
  },
  "areaServed": {
    "@type": "State",
    "name": "New Jersey"
  },
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Golf Cart Services",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Golf Cart Sales",
          "description": "New and used electric golf cart sales"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service", 
          "name": "Golf Cart Rentals",
          "description": "Daily, weekly, and monthly golf cart rentals"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Golf Cart Service & Repair",
          "description": "Professional maintenance and repair services"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Golf Cart Parts",
          "description": "Genuine parts and accessories"
        }
      }
    ]
  }
});

export const generateOfferCatalogSchema = (vehicles: any[]) => ({
  "@context": "https://schema.org",
  "@type": "OfferCatalog",
  "name": "Golf Cart Inventory",
  "description": "Complete inventory of electric golf carts available for sale",
  "itemListElement": vehicles.map(vehicle => ({
    "@type": "Offer",
    "itemOffered": {
      "@type": "Product",
      "name": vehicle.name,
      "brand": vehicle.brand,
      "image": vehicle.images?.[0] ? `https://burlingtoncountygolfcarts.com${vehicle.images[0]}` : undefined
    },
    "price": vehicle.price,
    "priceCurrency": "USD",
    "availability": vehicle.inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
    "url": `https://burlingtoncountygolfcarts.com/vehicles/${vehicle.id}`
  }))
});

export const generateContactPageSchema = () => ({
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "name": "Contact Burlington County Golf Carts",
  "description": "Get in touch with Burlington County Golf Carts for sales, service, rentals, and support",
  "url": "https://burlingtoncountygolfcarts.com/contact",
  "mainEntity": {
    "@type": "Organization",
    "name": "Burlington County Golf Carts",
    "contactPoint": [
      {
        "@type": "ContactPoint",
        "telephone": "1-844-844-6638",
        "contactType": "customer service",
        "areaServed": "US",
        "availableLanguage": "English"
      },
      {
        "@type": "ContactPoint",
        "email": "sales@tigongolfcarts.com",
        "contactType": "sales",
        "areaServed": "US"
      }
    ]
  }
});

export const generateTownPageSchema = (townName: string) => ({
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": `Golf Carts in ${townName}`,
  "description": `Professional golf cart sales, service, and rentals delivered to ${townName}, Burlington County, New Jersey`,
  "url": `https://burlingtoncountygolfcarts.com/${townName.toLowerCase().replace(/\s+/g, '-')}-golf-carts`,
  "mainEntity": {
    "@type": "LocalBusiness",
    "name": "Burlington County Golf Carts",
    "areaServed": {
      "@type": "City",
      "name": townName,
      "containedInPlace": {
        "@type": "AdministrativeArea",
        "name": "Burlington County",
        "containedInPlace": {
          "@type": "State",
          "name": "New Jersey"
        }
      }
    }
  },
  "breadcrumb": {
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://burlingtoncountygolfcarts.com"
      },
      {
        "@type": "ListItem", 
        "position": 2,
        "name": `${townName} Golf Carts`,
        "item": `https://burlingtoncountygolfcarts.com/${townName.toLowerCase().replace(/\s+/g, '-')}-golf-carts`
      }
    ]
  }
});